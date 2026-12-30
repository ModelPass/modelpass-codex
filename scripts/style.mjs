// ModelPass codex | a temporary, independent inspector stylesheet.
// Only use a fresh DevToolsActivePort file from this launch. No port scanning.
import { readFileSync, statSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
const marker = '[data-app-shell-frame]';

export function approved(raw) {
  try {
    const u = new URL(raw);
    if (u.username || u.password) return false;
    return u.protocol === 'app:' && u.host === '-' && u.pathname === '/index.html';
  } catch {
    return false;
  }
}
export function parseEndpoint(file, since) {
  const stat = statSync(file);
  if (!stat.isFile() || stat.size > 256 || stat.mtimeMs < since) throw Error('No fresh port file');
  const [p, path] = readFileSync(file, 'utf8').trim().split(/\r?\n/);
  const port = Number(p);
  if (
    !/^\d{4,5}$/.test(p) ||
    port < 1024 ||
    port > 65535 ||
    !/^\/devtools\/browser\/[0-9a-f-]{32,36}$/i.test(path)
  )
    throw Error('Invalid port file');
  return { port, path };
}
export async function windows({ port, path }) {
  async function get(route) {
    const res = await fetch('http://127.0.0.1:' + port + route, {
      redirect: 'error',
      signal: AbortSignal.timeout(1800),
    });
    if (!res.ok) throw Error('Host unavailable');
    return res.json();
  }
  const info = await get('/json/version');
  const ws = 'ws://127.0.0.1:' + port;
  if (info.webSocketDebuggerUrl !== ws + path) throw Error('Unexpected host');
  const entries = await get('/json/list');
  return entries
    .filter(
      (t) =>
        t.type === 'page' &&
        approved(t.url) &&
        /^[a-f0-9]{32}$/i.test(t.id) &&
        t.webSocketDebuggerUrl === ws + '/devtools/page/' + t.id,
    )
    .map((t) => t.webSocketDebuggerUrl);
}
export function readCSS() {
  const css = readFileSync(new URL('../theme/custom.css', import.meta.url), 'utf8');
  if (
    !css.startsWith('/* ModelPass codex ') ||
    css.length > 65536 ||
    /@import|url\s*\(|image-set\s*\(|@font-face|\\/i.test(css)
  )
    throw Error('Only the local ModelPass stylesheet is allowed');
  return css;
}
import { loadEngine } from './bundle.mjs';
const removePatch =
  '(() => { window.__modelPassSession?.dispose(); window.__cdxPrebootClean?.();return !document.getElementById("modelpass-tools")&&!document.documentElement.hasAttribute("data-mp-engine") })()';
const reportPatch = 'window.__modelPassSession?.report()??null';
export async function attach(endpoint, extended = false) {
  if (!/^ws:\/\/127\.0\.0\.1:\d{4,5}\/devtools\/page\/[a-f0-9]{32}$/i.test(endpoint))
    throw Error('Invalid window');
  let earlyId,
    activePatch = false;
  let activeEngine = extended ? loadEngine() : null;
  let lastBuildCheck = 0;
  const ws = new WebSocket(endpoint);
  let id = 0,
    sheet,
    navigation,
    last = '',
    changed = true;
  const pending = new Map();
  function disconnected() {
    for (const p of pending.values()) p.reject(Error('Window closed'));
    pending.clear();
  }
  ws.addEventListener('error', disconnected);
  ws.addEventListener('close', disconnected);
  ws.addEventListener('message', ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.method === 'DOM.documentUpdated') {
      changed = true;
      sheet = undefined;
    }
    if (msg.method === 'CSS.styleSheetRemoved' && msg.params.styleSheetId === sheet) {
      sheet = undefined;
      changed = true;
    }
    const p = pending.get(msg.id);
    if (p) {
      pending.delete(msg.id);
      if (msg.error) p.reject(Error('Unsupported style operation'));
      else p.resolve(msg.result);
    }
  });
  async function request(method, params = {}) {
    const n = ++id;
    let timer;
    try {
      return await new Promise((resolve, reject) => {
        timer = setTimeout(() => reject(Error('Style request timed out')), 8000);
        pending.set(n, { resolve, reject });
        ws.send(JSON.stringify({ id: n, method, params }));
      });
    } finally {
      clearTimeout(timer);
      pending.delete(n);
    }
  }
  try {
    for (let i = 0; i < 60 && ws.readyState === 0; i++) await sleep(40);
    if (ws.readyState !== 1) throw Error('No application window');
    async function runFixed(expression) {
      const reply = await request('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: false,
        userGesture: false,
      });
      if (reply.exceptionDetails) throw Error('ModelPass module execution failed');
      return reply.result?.value;
    }
    async function requireWorkspace() {
      const { root } = await request('DOM.getDocument', { depth: 0 });
      const lookup = (selector) => request('DOM.querySelector', { nodeId: root.nodeId, selector });
      if ((await lookup('[data-desktop-login-surface]')).nodeId) {
        throw Object.assign(new Error('当前是 Codex 登录页。请在官方客户端登录并进入工作区后重试。'), { code: 'login' });
      }
      if (!(await lookup(marker)).nodeId) throw Error('Missing application marker');
    }
    await request('DOM.enable');
    await request('CSS.enable');
    return {
      async status() {
        return extended ? runFixed(reportPatch) : null;
      },
      get active() {
        return ws.readyState === 1;
      },
      async apply() {
        const css = readCSS();
        const {
          frameTree: { frame },
        } = await request('Page.getFrameTree');
        if (!approved(frame.url)) throw Error('Unexpected application');
        // The application can finish reloading before the documentUpdated event arrives.
        if (navigation !== frame.loaderId) {
          sheet = undefined;
          navigation = frame.loaderId;
        }
        if (extended) {
          if (Date.now() - lastBuildCheck > 1800) {
            lastBuildCheck = Date.now();
            const build = readFileSync(new URL('../theme/integrity.json', import.meta.url), 'utf8');
            const version = JSON.parse(build)['runtime.js'];
            if (version !== activeEngine.version) {
              activeEngine = loadEngine();
              changed = true;
            }
          }
          if (!changed && activePatch && last === frame.loaderId) return;
          await requireWorkspace();
          if (activeEngine.early && !earlyId) {
            const hook = await request('Page.addScriptToEvaluateOnNewDocument', {
              source: activeEngine.early,
            });
            earlyId = hook.identifier;
          }
          const result = await runFixed(activeEngine.runtime);
          if (result !== 'modelpass-ok')
            throw Error(result === 'conflict' ? 'Conflicting theme' : 'Unsupported application window');
          activePatch = true;
          last = frame.loaderId;
          changed = false;
          return;
        }
        if (!changed && sheet && last === css) return;
        if (!sheet) {
          await requireWorkspace();
          // force creates a separate sheet instead of reusing the user's inspector sheet.
          const reply = await request('CSS.createStyleSheet', { frameId: frame.id, force: true });
          sheet = reply.styleSheetId;
          if (!sheet) throw Error('No new stylesheet');
        }
        await request('CSS.setStyleSheetText', { styleSheetId: sheet, text: css });
        last = css;
        changed = false;
      },
      async clear() {
        try {
          if (extended && activePatch && ws.readyState !== 1)
            throw Error('Window closed before validation');
          if (extended && ws.readyState === 1) {
            if (earlyId)
              await request('Page.removeScriptToEvaluateOnNewDocument', { identifier: earlyId }).catch(
                () => {},
              );
            if (activePatch || earlyId) {
              if (!(await runFixed(removePatch))) throw Error('Cleanup not confirmed');
              activePatch = false;
            }
          }
          if (sheet && ws.readyState === 1)
            await request('CSS.setStyleSheetText', { styleSheetId: sheet, text: '' });
        } finally {
          ws.close();
        }
      },
    };
  } catch (err) {
    ws.close();
    throw err;
  }
}
