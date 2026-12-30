import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { parseEndpoint, windows, readCSS, approved, attach } from '../scripts/style.mjs';

const palette = JSON.parse(readFileSync('src/palette.json', 'utf8'));
const id = 'D713C58D7E7EEEB8000C430A69851D2B';
const endpoint = 'ws://127.0.0.1:51234/devtools/page/' + id;
const path = '/devtools/browser/39ecb5bf-07ad-4816-9742-e21f363167e7';
const view = 'app://-/index.html?mode=main';
const original = globalThis.WebSocket;
const originalFetch = globalThis.fetch;
function ratio(x, y) {
  const luma = (hex) =>
    hex
      .slice(1)
      .match(/../g)
      .reduce((v, s, i) => {
        const x = parseInt(s, 16) / 255;
        return (
          v + [0.2126, 0.7152, 0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
        );
      }, 0.05);
  const a = luma(x),
    b = luma(y);
  return Math.max(a, b) / Math.min(a, b);
}
for (const [variant, p] of Object.entries(palette))
  test(variant + ' contrast and generated colors', () => {
    for (const k of ['ink', 'muted', 'accent', 'minus', 'plus', 'skill']) {
      assert(ratio(p[k], p.canvas) >= 4.5, k);
    }
    assert(ratio(p.ink, p.wash) >= 4.5);
    assert(ratio(p.onAccent, p.accent) >= 4.5);
    assert(readCSS().includes('--mp-canvas: ' + p.canvas));
    const code = readFileSync('theme/' + variant + '.txt', 'utf8').trim();
    assert(code.startsWith('codex-theme-v1:'));
    const model = JSON.parse(code.slice('codex-theme-v1:'.length));
    assert.equal(model.variant, variant);
    assert.equal(model.codeThemeId, 'one');
    assert.equal(model.theme.surface, p.canvas);
    assert.equal(model.theme.semanticColors.diffAdded, p.plus);
    assert.equal(model.theme.semanticColors.diffRemoved, p.minus);
    assert.equal(model.theme.semanticColors.skill, p.skill);
    assert.equal(model.theme.accent, p.accent);
    assert.equal(model.theme.ink, p.ink);
  });
test('reject older, malformed or privileged endpoints', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'mp-port-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const file = join(temp, 'DevToolsActivePort');
  writeFileSync(file, '51234\n' + path);
  assert.deepEqual(parseEndpoint(file, 0), { port: 51234, path });
  assert.throws(() => parseEndpoint(file, Date.now() + 10000));
  for (const value of ['80\n' + path, '65536\n' + path, '5234\n/other', 'xx\n' + path]) {
    writeFileSync(file, value);
    assert.throws(() => parseEndpoint(file, 0));
  }
});
test('deny foreign pages, redirects and mismatched socket destinations', async (t) => {
  const entry = { url: view, id, type: 'page', webSocketDebuggerUrl: endpoint };
  assert(approved(view));
  for (const url of [
    'https://example.com',
    'app://-/detached-window.html',
    'file:///index.html',
    'http://127.0.0.1.example.org:5234/',
    'devtools://devtools',
  ])
    assert(!approved(url));
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
  globalThis.fetch = async (url, opts) => {
    assert.equal(opts.redirect, 'error');
    return {
      ok: true,
      json: async () =>
        url.endsWith('version')
          ? { webSocketDebuggerUrl: 'ws://127.0.0.1:51234' + path }
          : [
              entry,
              { ...entry, url: 'https://example.com' },
              { ...entry, type: 'service_worker' },
              { ...entry, webSocketDebuggerUrl: 'ws://example.com' },
            ],
    };
  };
  assert.deepEqual(await windows({ port: 51234, path }), [endpoint]);
  await assert.rejects(windows({ port: 51234, path: path + 'a' }));
  await assert.rejects(attach('ws://example.com'));
});
function mockHost(t, marker) {
  const writes = [];
  let version = 1;
  t.after(() => {
    globalThis.WebSocket = original;
  });
  globalThis.WebSocket = class extends EventTarget {
    readyState = 1;
    close() {
      this.readyState = 3;
    }
    send(data) {
      const { method, id, params } = JSON.parse(data);
      let result = {};
      switch (method) {
        case 'DOM.enable':
        case 'CSS.enable':
          break;
        case 'Page.getFrameTree':
          result = { frameTree: { frame: { id: 'main', loaderId: String(version), url: view } } };
          break;
        case 'DOM.getDocument':
          assert.equal(params.depth, 0);
          result = { root: { nodeId: 1 } };
          break;
        case 'DOM.querySelector':
          result = { nodeId: params.selector === '[data-desktop-login-surface]'
            ? (marker === 'login' ? 3 : 0)
            : (marker === true ? 2 : 0) };
          break;
        case 'CSS.createStyleSheet':
          assert(params.force);
          result = { styleSheetId: 'mp-' + version };
          break;
        case 'CSS.setStyleSheetText':
          writes.push(params);
          break;
        default:
          throw Error('Unexpected method: ' + method);
      }
      this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify({ result, id }) }));
    }
  };
  return {
    writes,
    reload: () => {
      version++;
    },
  };
}
test('apply once, reload into a fresh stylesheet and clear only that sheet', async (t) => {
  const host = mockHost(t, true);
  const session = await attach(endpoint);
  await session.apply();
  await session.apply();
  assert.equal(host.writes.length, 1);
  assert.equal(host.writes[0].text, readCSS());
  host.reload();
  await session.apply();
  assert.equal(host.writes[1].styleSheetId, 'mp-2');
  await session.clear();
  assert.deepEqual(host.writes[2], { styleSheetId: 'mp-2', text: '' });
  assert(!session.active);
});
test('no writes when the application shell is absent', async (t) => {
  const host = mockHost(t, false);
  const session = await attach(endpoint);
  await assert.rejects(session.apply(), /marker/);
  await session.clear();
  assert.deepEqual(host.writes, []);
});

test('recognize login screen without modifying it', async (t) => {
  const host = mockHost(t, 'login');
  for (const full of [false, true]) {
    const session = await attach(endpoint, full);
    await assert.rejects(session.apply(), { code: 'login' });
    await session.clear();
  }
  assert.deepEqual(host.writes, []);
});
