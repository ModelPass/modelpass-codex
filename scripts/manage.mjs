import {
  existsSync,
  cpSync,
  mkdirSync,
  readFileSync,
  renameSync,
  lstatSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
import { randomUUID } from 'node:crypto';
import { loadEngine } from './bundle.mjs';
const [op, option, custom, ...more] = process.argv.slice(2);
const host = 'codex';
const name = 'modelpass-' + host;
const here = fileURLToPath(new URL('../', import.meta.url));
const root = resolve(custom || homedir(), '.modelpass');
const dest = join(root, name);
if (
  !['install', 'status', 'update', 'remove', 'undo'].includes(op) ||
  (option !== undefined && (option !== '--home' || !custom || !existsSync(custom))) ||
  more.length
) {
  console.error(
    'node scripts/manage.mjs install | status | update | remove | undo [--home <existing directory>]',
  );
  process.exit(2);
}
function guard(p) {
  if (lstatSync(p, { throwIfNoEntry: false })?.isSymbolicLink())
    throw Error('目录为链接，操作已取消 ' + p);
}
guard(root);
guard(dest);
const backup = dest + '-previous';
guard(backup);
const saved = dest + '-retired-' + randomUUID();
function moveAside(from) {
  if (existsSync(from)) renameSync(from, saved);
}
function known(folder) {
  const file = join(folder, 'package.json');
  if (!existsSync(file) || JSON.parse(readFileSync(file, 'utf8')).name !== name)
    throw Error('未知目录，已保留 ' + folder);
}
if (op === 'status') {
  console.log(dest, existsSync(dest) ? '已安装' : '未安装');
  process.exit(0);
}
mkdirSync(root, { recursive: true });

if (op === 'remove') {
  known(dest);
  moveAside(dest);
  console.log('已移除，原文件保存在', saved);
  process.exit(0);
}
if (op === 'undo') {
  known(backup);
  if (existsSync(dest)) {
    known(dest);
    moveAside(dest);
  }
  try {
    renameSync(backup, dest);
  } catch (e) {
    if (existsSync(saved)) renameSync(saved, dest);
    throw e;
  }
  console.log('已还原', dest);
  process.exit(0);
}
if (op === 'install' && existsSync(dest)) throw Error('已有安装，请使用 update');
if (op === 'update') known(dest);
loadEngine();
const tmp = dest + '-stage-' + randomUUID();
mkdirSync(tmp);
for (const item of [
  'src',
  'scripts',
  'theme',
  'tests',
  'docs',
  'Launch.cmd',
  'Verify.cmd',
  'Lightweight.cmd',
  'launch.sh',
  'preview.html',
  'package.json',
  'README.md',
  'NOTICE',
  'LICENSE',
  'CHANGES.md',
]) {
  cpSync(join(here, item), join(tmp, item), { recursive: true, errorOnExist: true, force: false });
}
if (op === 'update') {
  if (existsSync(backup)) {
    known(backup);
    moveAside(backup);
  }
  renameSync(dest, backup);
}
try {
  renameSync(tmp, dest);
} catch (err) {
  if (existsSync(backup) && !existsSync(dest)) renameSync(backup, dest);
  throw err;
}
console.log('已安装', dest, ' · 双击 Launch.cmd，或运行 sh launch.sh');
