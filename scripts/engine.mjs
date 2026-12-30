import { createHash } from 'node:crypto';
import { Script } from 'node:vm';
export function compile(host, read, css, out) {
  const manifest = JSON.parse(read('src/engine/manifest.json'));
  const modules = (ext) => manifest[ext].map((path) => read('src/engine/' + path)).join('\n');
  const dark = {
    191919: '0E0F13',
    '1F1F1F': '18191F',
    222222: '1C1E26',
    252525: '212534',
    303030: '272E3B',
    282828: '252939',
    '2A2A2A': '262A34',
    383838: '343844',
    '9C9C9C': 'A9B1C0',
    '74ABE2': '60A5FA',
    D97757: '4795EE',
    C6613F: '076BD9',
    BA5B3C: '0058B7',
    B85332: '0058B7',
    B25232: '0058B7',
    '9E4629': '004EAE',
    FAF9F6: 'FFFFFF',
    FAF9F5: 'FFFFFF',
    F2F0EA: 'F5F5F7',
    F4F3EE: 'F5F7FA',
    ECE9E1: 'EEF0F4',
    F0EEE7: 'E6F1FF',
    E5E1D8: 'DDEAFF',
    EAE6DE: 'E9EEF7',
    '1A1918': '1D1D1F',
    141413: '161923',
    '2E2C29': '414654',
    '6B6760': '5B6270',
    E2DDD3: 'DFE2E9',
  };
  const recolor = (s) =>
    s
      .replace(/#([a-f0-9]{6})\b/gi, (_, code) => '#' + (dark[code.toUpperCase()] || code))
      .replace(/rgba?\(198,\s*97,\s*63/g, (s) => s.replace(/198.*/, '0, 102, 204'))
      .replace(/rgba?\(217,\s*119,\s*87/g, (s) => s.replace(/217.*/, '78, 152, 239'))
      .replace(/rgba?\(25,\s*25,\s*25,/g, (s) => s.replace(/25.*/, '14, 15, 19,'));
  const credits =
    '/* ModelPass 0.2.0 / modified from Suzhe AI. Apache-2.0. See NOTICE & CHANGES.md. */\n';
  const full = credits + recolor(modules('css')) + '\n' + css + '\n' + read('src/pass.css');
  const engine = recolor(modules('js'));
  const boot = host === 'codex' ? read('src/engine/js/preboot.js') : '';
  const bundle =
    credits +
    read('src/runtime.js')
      .replace("/*CSS_TEXT*/''", () => JSON.stringify(full))
      .replace('/*HELPERS*/', () => read('src/marks.js') + '\n' + read('src/panel.js'))
      .replace('/*ENGINE*/', () => engine);
  if (bundle.includes('data:image/webp') || bundle.includes('/*ENGINE*/')) throw Error('Invalid assets');
  const entries = { 'extended.css': full, 'runtime.js': bundle };
  if (boot)
    entries['early.js'] =
      credits +
      '(()=>{if(window!==top || location.protocol!=="app:" || location.host!=="-" || location.pathname!=="/index.html")return;\n' +
      boot +
      '\n})()';
  const hashes = {};
  for (const [file, code] of Object.entries(entries)) {
    if (file.endsWith('.js')) new Script(code, { filename: file });
    out['theme/' + file] = code;
    hashes[file] = createHash('sha256').update(code).digest('hex');
  }
  out['theme/integrity.json'] = JSON.stringify(hashes, null, 2) + '\n';
}
