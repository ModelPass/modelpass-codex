import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
// These are fixed build artifacts from the local package. No remote code or user-supplied script argument.
const local = (file) =>
  readFileSync(new URL('../theme/' + file, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
export function loadEngine() {
  const hashes = JSON.parse(local('integrity.json'));
  function verified(file) {
    const code = local(file);
    if (createHash('sha256').update(code).digest('hex') !== hashes[file])
      throw Error('构建不一致，请重新执行 npm run build');
    return code;
  }
  const runtime = verified('runtime.js');
  const early = hashes['early.js'] ? verified('early.js') : null;
  return Object.freeze({ runtime, early, version: hashes['runtime.js'] });
}
