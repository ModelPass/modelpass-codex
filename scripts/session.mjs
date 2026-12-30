import { homedir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { lstatSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { parseEndpoint, windows, attach, readCSS } from './style.mjs';

const title = 'Codex';
const home = homedir();
const local =
  process.env.LOCALAPPDATA && !process.env.LOCALAPPDATA.includes('#!sandbox.')
    ? process.env.LOCALAPPDATA
    : join(home, 'AppData', 'Local');
const roaming = process.env.APPDATA || join(home, 'AppData', 'Roaming');
const mac = join(home, 'Library', 'Application Support');
const config = process.env.XDG_CONFIG_HOME || join(home, '.config');
const target =
  process.platform === 'win32'
    ? {
        apps: [
          join(local, 'Microsoft', 'WindowsApps', 'chatgpt-desktop.exe'),
          join(local, 'Programs', 'Codex', 'Codex.exe'),
          join(local, 'Programs', 'OpenAI Codex', 'Codex.exe'),
        ],
        profiles: [
          join(
            local,
            'Packages',
            'OpenAI.Codex_2p2nqsd0c76g0',
            'LocalCache',
            'Roaming',
            'Codex',
            'web',
            'Codex',
          ),
          join(roaming, 'Codex', 'web', 'Codex'),
          join(roaming, 'Codex'),
        ],
      }
    : process.platform === 'darwin'
      ? {
          apps: [
            '/Applications/' + title + '.app/Contents/MacOS/' + title,
            join(home, 'Applications', title + '.app', 'Contents', 'MacOS', title),
          ],
          profiles: [join(mac, title), join(mac, title, 'web', title)],
        }
      : {
          apps: ['/opt/codex/codex', '/usr/bin/codex-desktop'],
          profiles: [join(config, title), join(config, title, 'web', title)],
        };
// Windows execution aliases are reparse points. A following stat can report EACCES.
const app = target.apps.find((p) => {
  try {
    return !!lstatSync(p);
  } catch {
    return false;
  }
});
const files = target.profiles.map((dir) => join(dir, 'DevToolsActivePort'));
const run = process.argv.slice(2);
const verify = run.includes('--verify');
const full = run.includes('--full') || verify;
let snapshot = null;
let waiting = null;
if (!run.includes('--launch') || run.some((a) => !['--launch', '--full', '--verify'].includes(a))) {
  console.log('ModelPass ' + title + ' · ' + (app ? '检测到标准安装路径' : '未找到标准安装路径') + '。');
  console.log('仅检查路径。运行 node scripts/session.mjs --launch 可临时套用样式。');
  process.exit(0);
}
if (!app) {
  console.error('找不到 ' + title + ' 桌面版，请核对安装路径。');
  process.exit(1);
}
readCSS();
if (full) {
  const { loadEngine } = await import('./bundle.mjs');
  loadEngine();
  console.log(
    '增强模式 · 将运行本地 JavaScript 和样式，调整布局、输入、粘贴、用量和渲染。Alt+Shift+M 打开面板。',
  );
}
console.log('请先保存工作，完全退出 ' + title + '（包括托盘）。不会自动结束任何进程。');
console.log('本次启动会打开随机本机调试端口，同机进程可能借此访问应用。仅在可信的个人电脑上使用。');
console.log('按 Ctrl+C 移除样式。完全退出应用才能关闭调试端口。');
if (!stdin.isTTY) {
  console.error('请从本地交互终端启动。');
  process.exit(1);
}
const rl = createInterface({ input: stdin, output: stdout });
const answer = await rl.question('输入 y 确认临时启动，其他任意输入取消 > ');
rl.close();
if (answer.trim().toLowerCase() !== 'y') process.exit(0);
let stopping = false;
const stop = () => {
  stopping = true;
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
const start = Date.now();
const child = spawn(app, ['--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0'], {
  windowsHide: true,
  stdio: 'ignore',
  shell: false,
});
child.on('error', () => {
  console.error('应用启动失败。');
  stopping = true;
  process.exitCode = 1;
});
child.unref();
const connections = new Map();
let endpoint,
  ready = false,
  failures = 0,
  missing = 0;
try {
  while (!stopping) {
    if (!endpoint) {
      for (const file of files) {
        try {
          endpoint = parseEndpoint(file, start);
          break;
        } catch {
          /* Electron has not written the marker yet */
        }
      }
    }
    if (!ready && Date.now() - start > 45000) {
      console.error(waiting?.message || '45 秒内没有找到兼容的主窗口。请完全退出应用，再核对版本及安装位置。');
      process.exitCode = 1;
      break;
    }
    if (!endpoint) {
      await sleep(350);
      continue;
    }
    let targets;
    try {
      targets = await windows(endpoint);
      failures = 0;
    } catch {
      if (ready && ++failures >= 3) break;
      await sleep(800);
      continue;
    }
    for (const [url, c] of connections) {
      if (!targets.includes(url) || !c.active) {
        await c.clear().catch(() => {});
        connections.delete(url);
      }
    }
    let good = 0;
    for (const url of targets) {
      let c = connections.get(url);
      try {
        if (!c) {
          c = await attach(url, full);
          connections.set(url, c);
        }
        await c.apply();
        if (full && !ready) {
          snapshot = await c.status();
          if (
            !snapshot?.active ||
            !snapshot?.core ||
            !snapshot?.css ||
            !snapshot?.panel ||
            !snapshot?.perf ||
            snapshot?.frames !== 25
          )
            throw Error('增强模块加载不完整');
          console.log('验证通过', JSON.stringify(snapshot));
          if (verify) {
            stopping = true;
            console.log('验收模式将自动卸载本次补丁。');
          }
        }
        good++;
        if (!ready && !verify)
          console.log('ModelPass 已载入，跟随应用深浅色。保持终端打开，按 Ctrl+C 还原。');
        ready = true;
        if (verify) break;
      } catch (error) {
        if (!ready && error?.code === 'login') {
          if (!waiting) console.warn(error.message);
          waiting = error;
          if (verify) stopping = true;
        }
        if (c) {
          await c.clear().catch(() => {});
          connections.delete(url);
        }
      }
    }
    if (good) missing = 0;
    else if (ready && ++missing > 14) {
      console.warn('主窗口已关闭或当前版本无法继续适配。');
      break;
    }
    await sleep(ready ? 1800 : 550);
  }
} finally {
  const results = await Promise.allSettled([...connections.values()].map((c) => c.clear()));
  if (verify) {
    const cleared = ready && results.length > 0 && results.every((r) => r.status === 'fulfilled');
    if (!cleared) process.exitCode = 1;
    const report = {
      client: title,
      time: new Date().toISOString(),
      loaded: ready,
      screen: ready ? 'workspace' : (waiting?.code || 'unknown'),
      cleared,
      modules: snapshot,
    };
    console.log(JSON.stringify(report, null, 2));
    const { writeFileSync } = await import('node:fs');
    writeFileSync(
      new URL('../local-verification.json', import.meta.url),
      JSON.stringify(report, null, 2) + '\n',
    );
  }
  if (results.some((r) => r.status === 'rejected'))
    console.warn('有窗口无法即时还原，完全退出后正常重开可恢复。');
  console.log('样式会话已结束。请完全退出 ' + title + ' 以关闭调试端口，下次用原图标打开。');
}
