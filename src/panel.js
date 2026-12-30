// Compact, local-only diagnostics. No message body, account or clipboard reads.
function modelPassPanel(host, ctx) {
  const root = document.documentElement;
  const wrap = document.createElement('div');
  wrap.id = 'modelpass-tools';
  const shadow = wrap.attachShadow({ mode: 'open' });
  const locale = (root.lang || navigator.language || 'en').slice(0, 2);
  const words =
    {
      zh: [
        '窗口概览',
        '当前可见消息',
        '上下文',
        '官方用量',
        '窗口帧率',
        '已优化规则',
        '舒展阅读',
        '减少动效',
        '未提供',
        '关闭',
        '采样 2 秒',
        '显示用量栏',
        '到侧栏查看',
        '窗口数据仅在本机显示',
        '尚未采样',
      ],
      en: [
        'Window overview',
        'Visible messages',
        'Context',
        'Official usage',
        'Frame rate',
        'Optimized rules',
        'Reading mode',
        'Less motion',
        'Unavailable',
        'Close',
        'Sample 2s',
        'Usage rail',
        'See sidebar',
        'Window metrics stay local',
        'Not sampled',
      ],
      ja: [
        'ウィンドウ',
        '表示中のメッセージ',
        'コンテキスト',
        '使用量',
        'フレームレート',
        '最適化した規則',
        '読みやすく',
        '動きを減らす',
        '未取得',
        '閉じる',
        '2 秒計測',
        '使用量パネル',
        'サイドバー',
        '端末内のみ',
        '未計測',
      ],
      ko: [
        '창 개요',
        '보이는 메시지',
        '컨텍스트',
        '사용량',
        '프레임 속도',
        '최적화 규칙',
        '읽기 모드',
        '동작 줄이기',
        '정보 없음',
        '닫기',
        '2초 측정',
        '사용량 패널',
        '사이드바',
        '기기에서만 표시',
        '측정 전',
      ],
      ru: [
        'Обзор окна',
        'Сообщения в окне',
        'Контекст',
        'Лимиты',
        'Частота кадров',
        'Оптимизации',
        'Для чтения',
        'Меньше анимации',
        'Нет данных',
        'Закрыть',
        'Замер 2 с',
        'Панель лимитов',
        'Боковая панель',
        'Только на устройстве',
        'Нет замера',
      ],
    }[locale] || null;
  const t = words || [
    'Window overview',
    'Visible messages',
    'Context',
    'Official usage',
    'Frame rate',
    'Optimized rules',
    'Reading mode',
    'Less motion',
    'Unavailable',
    'Close',
    'Sample 2s',
    'Usage rail',
    'See sidebar',
    'Window metrics stay local',
    'Not sampled',
  ];
  shadow.innerHTML = `<style>
 :host{position:fixed;inset:auto 16px 78px auto;z-index:2147483000;display:block;-webkit-app-region:no-drag;color:var(--mp-ink);font:14px/1.5 system-ui,"Microsoft YaHei UI",sans-serif}
 *{box-sizing:border-box}button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;border-radius:9px;padding:7px 10px}
 button:hover{background:var(--mp-raised)}button:focus-visible{outline:2px solid var(--mp-accent)}
 #open{float:right;width:34px;height:34px;display:grid;place-items:center;background:var(--mp-panel);border:1px solid var(--mp-line);box-shadow:0 3px 12px #00183a19;padding:0;border-radius:12px}
 section{width:min(310px,calc(100vw - 32px));max-height:calc(100vh - 155px);overflow:auto;background:var(--mp-panel);border:1px solid var(--mp-line);box-shadow:0 12px 45px #00183a24;border-radius:18px;padding:16px;margin-bottom:10px}
 h2{font-size:16px;line-height:1.25;margin:0;font-weight:650}
 aside{color:var(--mp-accent);font-weight:600;font-size:12px}
 header,div,label{display:flex;align-items:center;justify-content:space-between;gap:8px}
 div,label{min-height:34px}b{font-size:13px;font-variant-numeric:tabular-nums}span,small{color:var(--mp-muted)}
 small{font-size:12px;display:block;margin-top:10px}
 progress{width:100%;height:7px;display:block;accent-color:var(--mp-accent)}[hidden]{display:none!important}
 input{accent-color:var(--mp-accent);width:17px;height:17px}
 #sample,#usage{background:var(--mp-wash);color:var(--mp-accent);font-size:13px;font-weight:550}
 hr{border:0;border-top:1px solid var(--mp-line);margin:10px 0}
 </style>
 <section hidden aria-label="${t[0]}"><header><h2>${t[0]}</h2><button id="close" aria-label="${t[9]}">✕</button></header>
 <aside>ModelPass · ${host === 'codex' ? 'Codex' : 'Antigravity'}</aside><hr>
 <div><span>${t[1]}</span><b id="messages"></b></div>
 <div><span>${t[2]}</span><b id="ctx"></b></div><progress aria-label="${t[2]}" max="100" hidden></progress>
 <div><span>${t[3]}</span><button id="usage">${host === 'codex' ? t[12] : t[11]}</button></div>
 <div><span>${t[5]}</span><b id="rules"></b></div>
 <div><span>${t[4]}</span><b id="fps">${t[14]}</b></div>
 <hr><label>${t[6]}<input type="checkbox" id="read"></label>
 <label>${t[7]}<input type="checkbox" id="still"></label>
 <div><button id="sample">${t[10]}</button><span>Alt ⇧ M</span></div>
 <small>${t[13]}</small></section>
 <button id="open" title="ModelPass · Alt+Shift+M" aria-label="ModelPass · ${t[0]}" aria-expanded="false">
 <svg width="19" height="20" viewBox="0 0 20 20" stroke="var(--mp-accent)" stroke-width="2.5" stroke-linecap="round"><path d="M3 15 6 5M7 13 9.5 7M10.5 14 13.5 4M14 16 17 6"/></svg></button>`;
  const $ = (s) => shadow.querySelector(s);
  const panel = $('section'),
    button = $('#open');
  let raf = 0,
    sampler = 0;
  const userBubble = host === 'codex' ? '[data-user-message-bubble="true"]' : '.agy-user-bubble';
  const meter =
    host === 'codex'
      ? '[data-testid="context-usage-indicator"],[data-testid="context-window-usage"],[aria-label*="context window" i],[aria-label*="上下文窗口"]'
      : '[data-testid="context-usage-indicator"]';
  const usage = () =>
    document.querySelector(
      host === 'codex'
        ? '.app-shell-left-panel button[aria-label="Usage"],[data-sidebar-navigation-root] button[aria-label*="用量"],button[data-testid="usage-button"],button[aria-label="Usage"],button[aria-label="用量"],button[aria-label^="Usage "],button[aria-label^="用量 "]'
        : '.cd-rail-btn',
    );
  function sync() {
    if (panel.hidden || document.hidden) return;
    $('#messages').textContent = String(document.querySelectorAll(userBubble).length);
    const m = document.querySelector(meter);
    const match = m?.getAttribute('aria-label')?.match(/(\d{1,3}(?:\.\d+)?)\s*%/);
    const n = match ? Number(match[1]) : NaN;
    const valid = Number.isFinite(n) && n >= 0 && n <= 100;
    $('#ctx').textContent = valid ? n + '%' : t[8];
    $('progress').hidden = !valid;
    if (valid) $('progress').value = n;
    const stat = window.__cdxPerfStats || window.__cdSelOpt;
    const rules = stat?.isRulesOptimized ?? stat?.expanded ?? stat?.optimized ?? stat?.rewritten;
    $('#rules').textContent = Number.isFinite(rules) ? String(rules) : t[8];
    const ctrl = usage();
    const pct = (ctrl?.getAttribute('aria-label') || '').match(/(\d{1,3}(?:\.\d+)?)\s*%/);
    const track = ctrl?.querySelector('[role="progressbar"][aria-valuenow]');
    const publicValue = track?.getAttribute('aria-valuenow');
    const v = pct
      ? Number(pct[1])
      : publicValue
        ? (100 * Number(publicValue)) / Number(track?.getAttribute('aria-valuemax') || 100)
        : NaN;
    const display = Number.isFinite(v) && v >= 0 && v <= 100 ? Math.round(v) + '% · ' : '';
    $('#usage').disabled = !ctrl;
    $('#usage').textContent = ctrl ? (host === 'codex' ? display + t[12] : t[11]) : t[8];
  }
  const show = (open) => {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    clearTimeout(sampler);
    if (open) {
      const pulse = () => {
        sync();
        sampler = setTimeout(pulse, 1500);
      };
      pulse();
      $('#close').focus({ preventScroll: true });
    } else {
      button.focus({ preventScroll: true });
    }
  };
  button.onclick = () => show(panel.hidden);
  $('#close').onclick = () => show(false);
  $('#usage').onclick = () => {
    const c = usage();
    if (c) {
      show(false);
      c.click();
    }
  };
  for (const key of ['read', 'still'])
    $('#' + key).onchange = (e) => root.setAttribute('data-mp-' + key, e.target.checked ? '1' : '0');
  $('#sample').onclick = () => {
    if (raf) return;
    const start = performance.now();
    let count = 0;
    $('#fps').textContent = '…';
    const tick = (now) => {
      count++;
      if (now - start < 2000) {
        raf = requestAnimationFrame(tick);
        return;
      }
      $('#fps').textContent = ((1000 * count) / (now - start)).toFixed(1) + ' fps';
      raf = 0;
    };
    raf = requestAnimationFrame(tick);
  };
  const hotkey = (e) => {
    if (e.isComposing || e.repeat) return;
    if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyM') {
      e.preventDefault();
      show(panel.hidden);
    } else if (e.key === 'Escape' && !panel.hidden) show(false);
  };
  window.addEventListener('keydown', hotkey, true);
  document.body.append(wrap);
  ctx.onCleanup(() => {
    clearTimeout(sampler);
    cancelAnimationFrame(raf);
    window.removeEventListener('keydown', hotkey, true);
    wrap.remove();
    root.removeAttribute('data-mp-read');
    root.removeAttribute('data-mp-still');
  });
}
