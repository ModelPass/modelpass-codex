// ModelPass "Ribbon" — three folding strokes, generated locally from geometry.
function modelPassFrames(spec) {
  const colors = {
    grow: '#388cf5',
    default: '#438ef5',
    think: '#9a84fc',
    search: '#279ed7',
    read: '#18ad99',
    code: '#4a87ee',
    write: '#996eea',
    compose: '#1ca7bd',
    blocked: '#e29b38',
  };
  const urls = {};
  for (const [key, { frames }] of Object.entries(spec)) {
    const [kind, phase] = key.split('.');
    const color = colors[kind] || colors.default;
    const parts = [];
    for (let i = 0; i < frames; i++) {
      const progress = i / (frames - 1);
      const angle = progress * Math.PI * 2;
      const s =
        phase === 'out'
          ? 1 - progress * 0.65
          : phase === 'in' || kind === 'grow'
            ? 0.35 + progress * 0.65
            : 1;
      const amplitude = kind === 'blocked' ? 0.35 : 2.1;
      const wave = (n) => (amplitude * Math.sin(angle + n)).toFixed(1);
      const y = i * 20;
      const line = [0, 1, 2, 3]
        .map((n) => {
          const x = 3 + n * 3.6;
          const top = 5 + Number(wave(n + Object.keys(colors).indexOf(kind)));
          const bottom = 15 + Number(wave(n + 1.2));
          return (
            '<path stroke-opacity="' +
            (0.6 + n * 0.13).toFixed(2) +
            '" d="M' +
            x.toFixed(1) +
            ' ' +
            bottom.toFixed(1) +
            'L' +
            (x + 3).toFixed(1) +
            ' ' +
            top.toFixed(1) +
            '"/>'
          );
        })
        .join('');
      parts.push(
        '<g transform="translate(10 ' +
          (y + 10) +
          ') scale(' +
          s.toFixed(3) +
          ') translate(-10 -10)">' +
          line +
          '</g>',
      );
    }
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="' +
      40 * frames +
      '" viewBox="0 0 20 ' +
      frames * 20 +
      '" stroke="' +
      color +
      '" stroke-width="2.5" stroke-linecap="round">' +
      parts.join('') +
      '</svg>';
    urls[key] = 'data:image/svg+xml;base64,' + btoa(svg);
  }
  return urls;
}
