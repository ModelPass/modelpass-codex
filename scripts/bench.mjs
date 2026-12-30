// Runs only the bundled offline test fixture, never a user profile.
import { fileURLToPath } from 'node:url';
import { loadEngine } from './bundle.mjs';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
loadEngine();
const lab = new URL('../tests/window.html', import.meta.url);
const apps = [
  join(process.env.ProgramFiles || 'C:/Program Files', 'Google/Chrome/Application/chrome.exe'),
  join(
    process.env['ProgramFiles(x86)'] || 'C:/Program Files (x86)',
    'Microsoft/Edge/Application/msedge.exe',
  ),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const exe = apps.find((p) => existsSync(p));
const toolkit = await import('playwright-core').catch(() => null);
if (!toolkit || !exe) {
  console.log('打开本机试验页，在载入增强版前后分别点击「测试布局耗时」。');
  console.log(fileURLToPath(lab));
  console.log('自动模式需要 Chrome 或 Edge 与开发依赖 playwright-core。');
  process.exit(0);
}
const browser = await toolkit.chromium.launch({ headless: true, executablePath: exe });
try {
  const page = await browser.newPage({ viewport: { width: 1480, height: 940 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  if (process.argv.includes('--compare')) {
    // In the offline lab only, compare identical CSS and patches with/without one module.
    const { readFileSync } = await import('node:fs');
    const { compile } = await import('./engine.mjs');
    const read = (name) => readFileSync(new URL('../' + name, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
    const engineName = '05-perf-engines.js';
    const built = {};
    compile('codex', (file) => file === 'src/engine/js/' + engineName ? '' : read(file),
      read('theme/custom.css'), built);
    if (built['theme/extended.css'] !== read('theme/extended.css')) throw Error('CSS mismatch');
    const pairs = [];
    for (let pair = 0; pair < 4; pair++) {
      const row = {};
      for (const enabled of pair % 2 ? [true, false] : [false, true]) {
        await page.goto(lab.href);
        await page.addScriptTag({content: enabled ? loadEngine().runtime : built['theme/runtime.js']});
        await page.waitForTimeout(1800);
        const stats = await page.evaluate(() => window.__modelPassSession.report());
        if (!stats.core || !stats.css || !stats.panel || stats.perf !== enabled) throw Error('Invalid comparison');
        const result = await page.evaluate(() => window.benchmark());
        if (!result.layout || errors.length) throw Error('Benchmark failed');
        row[enabled ? 'on' : 'off'] = result;
        await page.evaluate(() => window.__modelPassSession.dispose());
      }
      pairs.push(row);
    }
    const medianOfRuns = (key) => {
      const times = pairs.map(r=>r[key].medianMs).sort((a,b)=>a-b);
      return +((times[1]+times[2])/2).toFixed(2);
    };
    console.log(JSON.stringify({ engineName, pairs, offMs: medianOfRuns('off'), onMs: medianOfRuns('on') }, null, 2));
  } else {

    await page.goto(lab.href);
    const base = await page.evaluate(() => window.benchmark());
    await page.click('#load');
    await page.waitForFunction(() => window.__modelPassSession?.report().panel);
    await page.waitForTimeout(800);
    const report = await page.evaluate(() => window.__modelPassSession.report());
    const active = await page.evaluate(() => window.benchmark());
    await page.keyboard.press('Alt+Shift+KeyM');
    const context = await page.locator('#modelpass-tools #ctx').textContent();
    await page.keyboard.press('Escape');
    await page.evaluate(() => document.getElementById('unload').click());
    const restored = await page.evaluate(
      () => window.restored() && !window.__modelPassSession && !document.querySelector('#modelpass-tools'),
    );
    console.log(JSON.stringify({ base, active, report, context, restored, errors }, null, 2));
    if (
      !restored ||
      errors.length ||
      context !== '37%' ||
      !report.core ||
      !report.perf ||
      report.frames !== 25
    )
      process.exitCode = 1;
  }
} finally {
  await browser.close();
}
