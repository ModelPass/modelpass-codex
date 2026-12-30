/* ModelPass 0.2.0 / modified from Suzhe AI. Apache-2.0. See NOTICE & CHANGES.md. */
// This entry is assembled together with this project's fixed modules.
(()=>{
 'use strict';
 const host='codex';
 const root=document.documentElement;
 const slot='__modelPassSession';
 const marker='[data-app-shell-frame]';
 if(window!==top || !document.body || !document.querySelector(marker))return 'unsupported';
 if(window[slot])window[slot].dispose();
 if(typeof window.__cdxSelfClean==='function')return 'conflict';
 const unmount=[];
 const ctx={config:{},modules:{customCss:true,customJs:true},onCleanup(fn){if(typeof fn==='function')unmount.push(fn)}};
 const oldAttrs=new Map([...root.attributes].map(a=>[a.name,a.value]));
 const style=document.createElement('style');
 style.id='modelpass-codex-style';
 style.textContent="/* ModelPass 0.2.0 / modified from Suzhe AI. Apache-2.0. See NOTICE & CHANGES.md. */\n/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n:root {\n  --cd-sans: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", system-ui, \"PingFang SC\", \"Hiragino Sans\", \"Apple SD Gothic Neo\", \"Noto Sans CJK SC\", \"Noto Sans\", sans-serif;\n  --cd-mono: \"SF Mono\", ui-monospace, Menlo, Monaco, \"Cascadia Mono\", Consolas, \"PingFang SC\", \"Hiragino Sans\", monospace;\n  --cd-ease: cubic-bezier(0.2, 0, 0, 1);\n  --cd-ease-out: cubic-bezier(0.22, 1, 0.36, 1);\n  --cd-dur-instant: 50ms;\n  --cd-dur-ui: 95ms;\n  --cd-dur-enter: 150ms;\n  --cd-reading-w: 733px;\n  --cd-compose-w: 765px;\n  --cd-titlebar-h: 43px;\n  --cd-surface-0: #0E0F13;\n  --cd-surface-1: #18191F;\n  --cd-surface-2: #1C1E26;\n  --cd-surface-3: #272E3B;\n  --cd-surface-card: #202020;\n  --cd-surface-bubble: #212534;\n  --cd-surface-code: #18191F;\n  --cd-surface-code-inline: #252939;\n  --cd-surface-hover: #272727;\n  --cd-surface-hover-strong: #323232;\n  --cd-surface-selected: #2D2D2D;\n  --cd-surface-selected-hover: #272E3B;\n  --cd-ink-strong: #F5F5F5;\n  --cd-ink-1: #F5F5F5;\n  --cd-ink-2: #E5E5E5;\n  --cd-ink-3: #A9B1C0;\n  --cd-ink-4: #7A7A7A;\n  --cd-ink-italic: #B8B8B8;\n  --cd-border-subtle: rgba(255, 255, 255, 0.055);\n  --cd-border-default: #2D2D2D;\n  --cd-border-header: #262626;\n  --cd-border-strong: #3A3A3A;\n  --cd-border-quote: #343844;\n  --cd-accent: #076BD9;\n  --cd-accent-hover: #4795EE;\n  --cd-accent-active: #0058B7;\n  --cd-accent-dot: #4795EE;\n  --cd-link: #60A5FA;\n  --cd-link-hover: #9AC3EE;\n  --cd-good: #629987;\n  --cd-diff-add: #72D071;\n  --cd-diff-del: #F17778;\n  --cd-diff-mod: #FBB315;\n  --cd-warn: #D28E05;\n  --cd-bad: #DC3C3D;\n  --syntax-comment: #7F848E;\n  --syntax-keyword: #C678DD;\n  --syntax-string: #98C379;\n  --syntax-number: #D19A66;\n  --syntax-boolean: #56B6C2;\n  --syntax-function: #61AFEF;\n  --syntax-class: #E5C07B;\n  --syntax-type: #E5C07B;\n  --syntax-variable: #E06C75;\n  --syntax-property: #E06C75;\n  --syntax-attr: #D19A66;\n  --syntax-tag: #E06C75;\n  --syntax-operator: #56B6C2;\n  --syntax-punctuation: #ABB2BF;\n  --syntax-regexp: #98C379;\n  --syntax-meta: #61AFEF;\n  --syntax-builtin: #E5C07B;\n  --syntax-add: #72D071;\n  --syntax-del: #F17778;\n  --cd-selection: rgba(78, 152, 239, 0.28);\n  --cd-selection-fg: #F5F5F5;\n  --cd-focus-ring: rgba(235, 235, 235, 0.42);\n  --cd-switch-bg: #3A3A3A;\n  --cd-switch-border: rgba(255, 255, 255, 0.10);\n  --cd-settings-card-bg: #202020;\n  --cd-settings-card-border: rgba(255, 255, 255, 0.075);\n  --cd-settings-btn-bg: #262A34;\n  --cd-settings-btn-hover: #333333;\n  --cd-settings-btn-border: rgba(255, 255, 255, 0.095);\n  --cd-settings-btn-hover-border: rgba(255, 255, 255, 0.16);\n  --cd-settings-btn-fg: #ECECEC;\n  --cd-settings-btn-hover-fg: #FFFFFF;\n  --cd-canvas: var(--cd-surface-0);\n  --cd-sidebar: var(--cd-surface-1);\n  --cd-fg: var(--cd-ink-1);\n  --cd-fg-2: var(--cd-ink-2);\n  --cd-fg-3: var(--cd-ink-3);\n  --cd-fg-4: var(--cd-ink-4);\n  --cd-line: var(--cd-border-default);\n  --cd-hover: rgba(255, 255, 255, 0.06);\n  --cd-highlight-top: inset 0 1px 0 rgba(255, 255, 255, 0.055);\n  --cd-shadow-composer: 0 4px 16px rgba(0, 0, 0, 0.22), 0 1px 2px rgba(0, 0, 0, 0.14);\n  --cd-shadow-popover: inset 0 1px 0 rgba(255, 255, 255, 0.045), 0 12px 28px rgba(0, 0, 0, 0.44), 0 2px 6px rgba(0, 0, 0, 0.24);\n  --cd-shadow-dialog: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 24px 60px rgba(0, 0, 0, 0.56);\n  --cd-imessage-spring: linear(\n    0,\n    0.019 2.3%,\n    0.068 4.7%,\n    0.136 7%,\n    0.214 9.3%,\n    0.38 14%,\n    0.535 18.6%,\n    0.666 23.3%,\n    0.77 27.9%,\n    0.848 32.6%,\n    0.905 37.2%,\n    0.945 41.9%,\n    0.972 46.5%,\n    0.989 51.2%,\n    0.999 55.8%,\n    1.004 60.5%,\n    1.006 67.4%,\n    1.005 74.4%,\n    1.003 83.7%,\n    1.001 93%,\n    1\n  );\n  --font-sans: var(--cd-sans) !important;\n  --font-mono: var(--cd-mono) !important;\n  --font-ui-family: var(--cd-sans) !important;\n  --codex-content-font-family: var(--cd-sans) !important;\n  --font-code-family: var(--cd-mono) !important;\n  --diffs-header-font-family: var(--cd-sans) !important;\n  --diffs-font-family: var(--cd-mono) !important;\n  --font-ui-weight: 400 !important;\n  --font-weight-light: 300 !important;\n  --font-weight-normal: 400 !important;\n  --font-weight-medium: 500 !important;\n  --font-weight-semibold: 600 !important;\n  --font-weight-bold: 700 !important;\n  --codex-chat-font-size: 15px !important;\n  --codex-chat-code-font-size: 13px !important;\n  --font-code-size: 13px !important;\n  --diffs-font-size: 13px !important;\n  --app-color-background-surface: var(--cd-surface-0) !important;\n  --app-color-background-surface-under: var(--cd-surface-1) !important;\n  --app-color-background-primary: var(--cd-surface-0) !important;\n  --app-color-background-elevated-primary: var(--cd-surface-3) !important;\n  --app-color-background-elevated-primary-opaque: var(--cd-surface-3) !important;\n  --app-color-background-elevated-secondary: var(--cd-surface-2) !important;\n  --app-color-background-elevated-secondary-opaque: var(--cd-surface-2) !important;\n  --app-color-background-application-menu: var(--cd-surface-3) !important;\n  --app-color-background-control: var(--cd-surface-3) !important;\n  --app-color-background-editor-opaque: var(--cd-surface-3) !important;\n  --app-color-foreground: var(--cd-ink-1) !important;\n  --app-color-text-foreground: var(--cd-ink-1) !important;\n  --app-color-text-foreground-secondary: var(--cd-ink-2) !important;\n  --app-color-text-accent: var(--cd-accent) !important;\n  --app-color-icon-accent: var(--cd-accent) !important;\n  --app-color-border: var(--cd-border-subtle) !important;\n  --app-color-border-heavy: var(--cd-border-strong) !important;\n  --app-color-border-light: var(--cd-border-subtle) !important;\n  --app-color-border-focus: var(--cd-focus-ring) !important;\n  --color-surface: var(--cd-surface-0) !important;\n  --color-surface-elevated: var(--cd-surface-3) !important;\n  --color-surface-elevated-secondary: var(--cd-surface-2) !important;\n  --color-background-surface: var(--cd-surface-0) !important;\n  --color-background-surface-elevated-secondary: var(--cd-surface-2) !important;\n  --color-surface-secondary: var(--cd-surface-1) !important;\n  --color-surface-tertiary: var(--cd-surface-hover) !important;\n  --color-background-panel: var(--cd-surface-2) !important;\n  --color-background-execution-output: var(--cd-surface-code) !important;\n  --color-background-user-message: var(--cd-surface-bubble) !important;\n  --color-text-user-message: var(--cd-ink-1) !important;\n  --color-foreground: var(--cd-ink-1) !important;\n  --color-text: var(--cd-ink-1) !important;\n  --color-text-prose: var(--cd-ink-1) !important;\n  --color-text-primary: var(--cd-ink-1) !important;\n  --color-text-secondary: var(--cd-ink-2) !important;\n  --color-text-tertiary: var(--cd-ink-3) !important;\n  --color-border: var(--cd-border-default) !important;\n  --color-unread: #4795EE !important;\n  --color-chart-purple: #E28E70 !important;\n  --color-text-chat-accent-purple: #E28E70 !important;\n  --color-persistent-solid: #E09F5A !important;\n  --color-text-persistent: #E6A868 !important;\n  --color-token-bg-primary: var(--cd-surface-0) !important;\n  --color-token-side-bar-background: var(--cd-surface-1) !important;\n  --color-token-text-primary: var(--cd-ink-1) !important;\n  --color-token-border: var(--cd-border-default) !important;\n  --color-token-dropdown-background: var(--cd-surface-3) !important;\n  --color-codex-terminal-background: var(--cd-surface-0) !important;\n  --color-codex-terminal-foreground: var(--cd-ink-1) !important;\n  --wb-surface-primary: var(--cd-surface-0) !important;\n  --wb-surface-secondary: var(--cd-surface-1) !important;\n  --wb-text-primary: var(--cd-ink-1) !important;\n  --wb-text-secondary: var(--cd-ink-2) !important;\n  --wb-text-tertiary: var(--cd-ink-3) !important;\n  --wb-border: var(--cd-border-subtle) !important;\n  --radius-token-row: 8px !important;\n}\n\nhtml[data-codex-os=\"win32\"],\nhtml[data-cd-os=\"win\"] {\n  --cd-sans: \"Segoe UI Variable\", \"Segoe UI\", \"Microsoft YaHei UI\", \"Microsoft YaHei\", system-ui, sans-serif;\n  --cd-mono: \"Cascadia Mono\", Consolas, \"Microsoft YaHei UI\", \"Microsoft YaHei\", monospace;\n  font-synthesis: weight style !important;\n  text-rendering: auto;\n}\n\nhtml:lang(ja) {\n  --cd-sans: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Hiragino Sans\", \"Yu Gothic UI\", \"Meiryo UI\", \"Noto Sans CJK JP\", system-ui, sans-serif;\n}\n\nhtml:lang(ko) {\n  --cd-sans: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", \"Noto Sans CJK KR\", system-ui, sans-serif;\n}\n\nhtml[data-codex-os=\"win32\"],\nhtml[data-cd-os=\"win\"],\nhtml[data-codex-os=\"win32\"] body,\nhtml[data-cd-os=\"win\"] body,\nhtml[data-codex-os=\"win32\"] button,\nhtml[data-cd-os=\"win\"] button,\nhtml[data-codex-os=\"win32\"] input,\nhtml[data-cd-os=\"win\"] input,\nhtml[data-codex-os=\"win32\"] textarea,\nhtml[data-cd-os=\"win\"] textarea,\nhtml[data-codex-os=\"win32\"] select,\nhtml[data-cd-os=\"win\"] select,\nhtml[data-codex-os=\"win32\"] nav,\nhtml[data-cd-os=\"win\"] nav,\nhtml[data-codex-os=\"win32\"] header,\nhtml[data-cd-os=\"win\"] header,\nhtml[data-codex-os=\"win32\"] aside,\nhtml[data-cd-os=\"win\"] aside,\nhtml[data-codex-os=\"win32\"] main,\nhtml[data-cd-os=\"win\"] main,\nhtml[data-codex-os=\"win32\"] [role=\"menu\"],\nhtml[data-cd-os=\"win\"] [role=\"menu\"],\nhtml[data-codex-os=\"win32\"] [role=\"listbox\"],\nhtml[data-cd-os=\"win\"] [role=\"listbox\"],\nhtml[data-codex-os=\"win32\"] [data-turn-transcript],\nhtml[data-cd-os=\"win\"] [data-turn-transcript] {\n  -webkit-font-smoothing: subpixel-antialiased !important;\n  -moz-osx-font-smoothing: auto !important;\n  font-synthesis: weight style !important;\n  font-variation-settings: normal !important;\n  text-shadow: none !important;\n}\n\nhtml[data-codex-os=\"win32\"] body .antialiased,\nhtml[data-cd-os=\"win\"] body .antialiased,\nhtml[data-codex-os=\"win32\"] body [class*=\"antialiased\"],\nhtml[data-cd-os=\"win\"] body [class*=\"antialiased\"] {\n  -webkit-font-smoothing: subpixel-antialiased !important;\n  -moz-osx-font-smoothing: auto !important;\n}\n\n@media (-webkit-min-device-pixel-ratio: 1.5), (min-resolution: 1.5dppx) {\n  html[data-cd-os=\"mac\"] body {\n    -webkit-font-smoothing: antialiased !important;\n  }\n}\n\nhtml,\nbody,\n[data-app-shell-frame] {\n  font-family: var(--cd-sans) !important;\n  color: var(--cd-ink-1) !important;\n  background-color: var(--cd-surface-0) !important;\n  background-image: none !important;\n  letter-spacing: 0;\n}\n\n[data-app-shell-surface-backing],\n[data-app-shell-main-surface],\n[data-app-shell-main-pane] {\n  background-color: var(--cd-surface-0) !important;\n  background-image: none !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n}\n\n[data-app-shell-frame] ::selection,\n.cd-txt-modal ::selection {\n  background-color: var(--cd-selection) !important;\n  color: var(--cd-selection-fg) !important;\n}\n\nhtml[data-cd-input=\"keyboard\"] [data-app-shell-frame] :focus-visible:not(.ProseMirror):not([contenteditable=\"true\"]):not(textarea):not(input) {\n  outline: 1.5px solid var(--cd-focus-ring) !important;\n  outline-offset: 1px !important;\n}\n\nhtml[data-cd-input=\"pointer\"] [data-app-shell-frame] button:focus,\nhtml[data-cd-input=\"pointer\"] [data-app-shell-frame] button:focus-visible,\nhtml[data-cd-input=\"pointer\"] [data-app-shell-frame] [role=\"button\"]:focus,\nhtml[data-cd-input=\"pointer\"] [data-app-shell-frame] [role=\"button\"]:focus-visible {\n  outline: none !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n  --tw-ring-offset-shadow: 0 0 #0000 !important;\n}\n\n.ProseMirror:focus,\n.ProseMirror:focus-visible,\n[data-composer-input] [contenteditable=\"true\"]:focus,\n[data-composer-input] [contenteditable=\"true\"]:focus-visible {\n  outline: none !important;\n  box-shadow: none !important;\n}\n\n[data-app-shell-frame] button.transition-all,\n[data-composer-body] .transition-all {\n  transition-property: background-color, color, border-color, opacity !important;\n  transition-duration: 50ms !important;\n  transition-timing-function: var(--cd-ease) !important;\n}\n\n[data-app-action-timeline-scroll],\n[data-app-action-sidebar-scroll],\n[data-user-message-bubble=\"true\"],\n[data-turn-disclosure-button],\n[data-composer-navigation-target=\"reasoning\"],\n[data-composer-navigation-target=\"permissions\"],\n[data-markdown-table=\"true\"] button,\n.CodeBlock-zu1QM3 button,\n.CodeSurface-UAMd1A button {\n  transition: none !important;\n}\n\nbody button:active,\nbody [role=\"button\"]:active,\nbody [role=\"menuitem\"]:active,\nbody [role=\"option\"]:active {\n  transition-duration: 0ms !important;\n}\n\nhtml,\nbody,\n[data-app-action-timeline-scroll],\n[data-app-action-sidebar-scroll],\n.Navigation-bibgtK,\n[data-sidebar-navigation-root],\n.app-shell-left-panel .overflow-y-auto,\n[data-composer-body],\n[role=\"menu\"],\n[data-radix-menu-content],\n.Menu-FcZccz,\n.ViewTrack-MubBQo,\n.ViewPanel-7FY74b,\n.ModelList-I4a0SH,\n[data-radix-scroll-area-viewport],\n.CodeBlock-zu1QM3 pre,\n.CodeSurface-UAMd1A pre,\n.TableScroller-ZhMTLB,\n.settings-dialog-content,\n.cd-txt-modal-pre {\n  scrollbar-width: auto !important;\n  scrollbar-color: auto !important;\n}\n\n[data-app-action-timeline-scroll]::-webkit-scrollbar,\n[data-app-action-sidebar-scroll]::-webkit-scrollbar,\n.Navigation-bibgtK::-webkit-scrollbar,\n[data-sidebar-navigation-root]::-webkit-scrollbar,\n.app-shell-left-panel .overflow-y-auto::-webkit-scrollbar,\n[data-composer-body]::-webkit-scrollbar,\n[role=\"menu\"]::-webkit-scrollbar,\n[data-radix-menu-content]::-webkit-scrollbar,\n.Menu-FcZccz::-webkit-scrollbar,\n.ViewTrack-MubBQo::-webkit-scrollbar,\n.ViewPanel-7FY74b::-webkit-scrollbar,\n.ModelList-I4a0SH::-webkit-scrollbar,\n[data-radix-scroll-area-viewport]::-webkit-scrollbar,\n.CodeBlock-zu1QM3 pre::-webkit-scrollbar,\n.CodeSurface-UAMd1A pre::-webkit-scrollbar,\n.TableScroller-ZhMTLB::-webkit-scrollbar,\n.settings-dialog-content::-webkit-scrollbar,\n.cd-txt-modal-pre::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n\n[data-app-action-timeline-scroll]::-webkit-scrollbar-track,\n[data-app-action-sidebar-scroll]::-webkit-scrollbar-track,\n.Navigation-bibgtK::-webkit-scrollbar-track,\n[data-sidebar-navigation-root]::-webkit-scrollbar-track,\n.app-shell-left-panel .overflow-y-auto::-webkit-scrollbar-track,\n[data-composer-body]::-webkit-scrollbar-track,\n[role=\"menu\"]::-webkit-scrollbar-track,\n[data-radix-menu-content]::-webkit-scrollbar-track,\n.Menu-FcZccz::-webkit-scrollbar-track,\n.ViewTrack-MubBQo::-webkit-scrollbar-track,\n.ViewPanel-7FY74b::-webkit-scrollbar-track,\n.ModelList-I4a0SH::-webkit-scrollbar-track,\n[data-radix-scroll-area-viewport]::-webkit-scrollbar-track,\n.CodeBlock-zu1QM3 pre::-webkit-scrollbar-track,\n.CodeSurface-UAMd1A pre::-webkit-scrollbar-track,\n.TableScroller-ZhMTLB::-webkit-scrollbar-track,\n.settings-dialog-content::-webkit-scrollbar-track,\n.cd-txt-modal-pre::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n[data-app-action-timeline-scroll]::-webkit-scrollbar-button,\n[data-app-action-sidebar-scroll]::-webkit-scrollbar-button,\n.Navigation-bibgtK::-webkit-scrollbar-button,\n[data-sidebar-navigation-root]::-webkit-scrollbar-button,\n.app-shell-left-panel .overflow-y-auto::-webkit-scrollbar-button,\n[data-composer-body]::-webkit-scrollbar-button,\n[role=\"menu\"]::-webkit-scrollbar-button,\n[data-radix-menu-content]::-webkit-scrollbar-button,\n.Menu-FcZccz::-webkit-scrollbar-button,\n.ViewTrack-MubBQo::-webkit-scrollbar-button,\n.ViewPanel-7FY74b::-webkit-scrollbar-button,\n.ModelList-I4a0SH::-webkit-scrollbar-button,\n[data-radix-scroll-area-viewport]::-webkit-scrollbar-button,\n.CodeBlock-zu1QM3 pre::-webkit-scrollbar-button,\n.CodeSurface-UAMd1A pre::-webkit-scrollbar-button,\n.TableScroller-ZhMTLB::-webkit-scrollbar-button,\n.settings-dialog-content::-webkit-scrollbar-button,\n.cd-txt-modal-pre::-webkit-scrollbar-button {\n  display: none !important;\n  width: 0 !important;\n  height: 0 !important;\n}\n\n[data-app-action-sidebar-scroll]::-webkit-scrollbar-thumb,\n.Navigation-bibgtK::-webkit-scrollbar-thumb,\n[data-sidebar-navigation-root]::-webkit-scrollbar-thumb,\n.app-shell-left-panel .overflow-y-auto::-webkit-scrollbar-thumb {\n  background-color: transparent !important;\n  border-radius: 999px;\n}\n\n[data-app-action-sidebar-scroll]:hover::-webkit-scrollbar-thumb,\n.Navigation-bibgtK:hover::-webkit-scrollbar-thumb,\n[data-sidebar-navigation-root]:hover::-webkit-scrollbar-thumb,\n.app-shell-left-panel .overflow-y-auto:hover::-webkit-scrollbar-thumb {\n  background-color: rgba(255, 255, 255, 0.14) !important;\n}\n\n[data-app-action-timeline-scroll]::-webkit-scrollbar-thumb,\n[data-composer-body]::-webkit-scrollbar-thumb,\n[role=\"menu\"]::-webkit-scrollbar-thumb,\n[data-radix-menu-content]::-webkit-scrollbar-thumb,\n.Menu-FcZccz::-webkit-scrollbar-thumb,\n.ViewTrack-MubBQo::-webkit-scrollbar-thumb,\n.ViewPanel-7FY74b::-webkit-scrollbar-thumb,\n.ModelList-I4a0SH::-webkit-scrollbar-thumb,\n[data-radix-scroll-area-viewport]::-webkit-scrollbar-thumb,\n.CodeBlock-zu1QM3 pre::-webkit-scrollbar-thumb,\n.CodeSurface-UAMd1A pre::-webkit-scrollbar-thumb,\n.TableScroller-ZhMTLB::-webkit-scrollbar-thumb,\n.settings-dialog-content::-webkit-scrollbar-thumb,\n.cd-txt-modal-pre::-webkit-scrollbar-thumb {\n  background-color: rgba(255, 255, 255, 0.14);\n  border-radius: 999px;\n}\n\n[data-app-action-timeline-scroll]::-webkit-scrollbar-thumb:hover,\n[data-app-action-sidebar-scroll]::-webkit-scrollbar-thumb:hover,\n.Navigation-bibgtK::-webkit-scrollbar-thumb:hover,\n[data-sidebar-navigation-root]::-webkit-scrollbar-thumb:hover,\n.app-shell-left-panel .overflow-y-auto::-webkit-scrollbar-thumb:hover,\n[data-composer-body]::-webkit-scrollbar-thumb:hover,\n[role=\"menu\"]::-webkit-scrollbar-thumb:hover,\n[data-radix-menu-content]::-webkit-scrollbar-thumb:hover,\n.Menu-FcZccz::-webkit-scrollbar-thumb:hover,\n.ViewTrack-MubBQo::-webkit-scrollbar-thumb:hover,\n.ViewPanel-7FY74b::-webkit-scrollbar-thumb:hover,\n.ModelList-I4a0SH::-webkit-scrollbar-thumb:hover,\n[data-radix-scroll-area-viewport]::-webkit-scrollbar-thumb:hover,\n.CodeBlock-zu1QM3 pre::-webkit-scrollbar-thumb:hover,\n.CodeSurface-UAMd1A pre::-webkit-scrollbar-thumb:hover,\n.TableScroller-ZhMTLB::-webkit-scrollbar-thumb:hover,\n.settings-dialog-content::-webkit-scrollbar-thumb:hover,\n.cd-txt-modal-pre::-webkit-scrollbar-thumb:hover {\n  background-color: rgba(255, 255, 255, 0.28) !important;\n}\n\n[data-codex-window-type=\"electron\"] .backdrop-blur,\n[data-codex-window-type=\"electron\"] .backdrop-blur-xs,\n[data-codex-window-type=\"electron\"] .backdrop-blur-sm,\n[data-codex-window-type=\"electron\"] .backdrop-blur-md,\n[data-codex-window-type=\"electron\"] .backdrop-blur-lg,\n[data-codex-window-type=\"electron\"] .backdrop-blur-xl,\n[data-codex-window-type=\"electron\"] .backdrop-blur-2xl,\n.settings-dialog-backdrop,\n.ModalBackdrop-pe1l3v,\n.beaconModalOverlay-M55fyr,\n.command-menu-dialog [cmdk-root],\n.command-menu-dialog [data-cmdk-root],\n.unified-search-dialog [cmdk-root],\n.Popover-L4KKPp,\n.Tooltip-sLfqIo,\n.Modal-jjEbVG,\n.ghostSecondaryPillBackground-mV3Y7o,\n.background-uNUrfY,\n[data-radix-popper-content-wrapper] > div,\n[data-radix-menu-content],\n[data-radix-popover-content],\n[data-radix-tooltip-content],\n[data-radix-dialog-overlay],\n[role=\"dialog\"],\n[role=\"menu\"],\n[role=\"listbox\"],\n[role=\"tooltip\"] {\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n\n.fallbackDragRegion-Sk6O8b {\n  display: none !important;\n}\n\n.vertical-scroll-fade-mask,\n.vertical-scroll-fade-mask-top,\n.vertical-scroll-fade-mask-bottom,\n.horizontal-scroll-fade-mask,\n.loading-shimmer-mask,\n.MarkdownRoot-rZKhxa[data-markdown-animated] .FadeListDecoration-F9SN5z::marker {\n  animation-name: none !important;\n  animation-timeline: auto !important;\n  mask: none !important;\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n}\n\n[role=\"menu\"],\n[role=\"listbox\"],\n.Popover-L4KKPp,\n.suggestionMenu-EeXWU_,\n.compactSuggestionMenu-PCnzJo,\n[data-radix-popper-content-wrapper] > div,\n[data-radix-menu-content],\n[data-radix-popover-content] {\n  background-color: var(--cd-surface-3) !important;\n  background-image: none !important;\n  border: 1px solid var(--cd-border-subtle) !important;\n  border-radius: 12px !important;\n  padding: 4px !important;\n  box-shadow: var(--cd-shadow-popover) !important;\n  color: var(--cd-ink-1) !important;\n}\n\n[data-radix-popper-content-wrapper] > [data-cd-nav-preview-pop=\"1\"],\n[data-slot=\"popover-content\"][data-cd-nav-preview-pop=\"1\"] {\n  background-color: #272E3B !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.085) !important;\n  border-radius: 12px !important;\n  padding: 0 !important;\n  margin-left: 6px !important;\n  overflow: hidden !important;\n  box-shadow: var(--cd-shadow-popover) !important;\n  animation: none !important;\n  transition: none !important;\n}\n\n[data-thread-user-message-navigation-tooltip-preview] {\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n  --tw-ring-offset-shadow: 0 0 #0000 !important;\n  padding: 12px 14px !important;\n  width: max-content !important;\n  min-width: 220px !important;\n  max-width: 296px !important;\n  color: #EFEFEF !important;\n}\n\n[data-thread-user-message-navigation-tooltip-preview] > div:first-child {\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 600 !important;\n  color: #F3F3F3 !important;\n}\n\n[data-thread-user-message-navigation-tooltip-preview] .preview-bnFW62,\n[data-thread-user-message-navigation-tooltip-preview] .preview-bnFW62 p {\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 17px !important;\n  font-weight: 400 !important;\n  color: #9E9E9E !important;\n  padding-left: 0 !important;\n}\n\n[data-thread-user-message-navigation-tooltip-preview] .preview-bnFW62 strong {\n  font-weight: 500 !important;\n  color: #D8D8D8 !important;\n}\n\n[role=\"listbox\"]:empty {\n  display: none !important;\n}\n\n[role=\"dialog\"] [role=\"listbox\"],\n[cmdk-root] [role=\"listbox\"],\n[data-cmdk-root] [role=\"listbox\"],\n.unified-search-dialog [role=\"listbox\"],\n.command-menu-dialog [role=\"listbox\"] {\n  background-color: transparent !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  padding: 0 !important;\n  box-shadow: none !important;\n}\n\n[data-radix-popper-content-wrapper] > [data-radix-menu-content],\n[data-radix-popper-content-wrapper] > .ModelPickerDropdownContent-BBm8p1,\n.ModelPickerDropdownContent-BBm8p1 {\n  --model-picker-background: #262626 !important;\n  --dropdown-overlay-ring-width: 0px !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n  --tw-ring-offset-shadow: 0 0 #0000 !important;\n  background-color: #262626 !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.10) !important;\n  border-radius: 14px !important;\n  padding: 6px !important;\n  overflow: hidden !important;\n  box-shadow: var(--cd-shadow-popover) !important;\n}\n\n.Menu-FcZccz {\n  --model-picker-highlight-color: #E28E70 !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  max-height: 368px !important;\n}\n\n.ViewTrack-MubBQo,\n.ViewPanel-7FY74b,\n.ModelListMotion-iyH7rX,\n.ModelList-I4a0SH {\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  outline: 0 !important;\n  box-shadow: none !important;\n}\n\n.ModelListMotion-iyH7rX {\n  max-height: min(356px, calc(var(--app-menu-max-height, var(--radix-dropdown-menu-content-available-height, 360px)) - 12px)) !important;\n}\n\n.ModelList-I4a0SH {\n  padding-inline: 2px !important;\n  padding-bottom: 10px !important;\n  box-sizing: border-box !important;\n}\n\n[data-radix-menu-content][data-cd-search-menu=\"1\"] {\n  background-color: #212534 !important;\n  border: 1px solid rgba(255, 255, 255, 0.095) !important;\n  border-radius: 12px !important;\n  padding: 6px !important;\n  box-shadow: var(--cd-shadow-popover) !important;\n}\n\n[data-radix-menu-content][data-cd-search-menu=\"1\"] > div:first-child {\n  display: flex !important;\n  align-items: center !important;\n  min-height: 32px !important;\n  padding: 0 9px !important;\n  margin-bottom: 5px !important;\n  border-radius: 8px !important;\n  background-color: #1C1C1C !important;\n  border: 1px solid rgba(255, 255, 255, 0.07) !important;\n  box-shadow: none !important;\n}\n\n[data-radix-menu-content][data-cd-search-menu=\"1\"] > div:first-child:focus-within {\n  border-color: rgba(255, 255, 255, 0.16) !important;\n  background-color: #1A1A1A !important;\n}\n\n[data-radix-menu-content][data-cd-search-menu=\"1\"] input {\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  color: var(--cd-ink-1) !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  outline: none !important;\n}\n\n[data-radix-menu-content][data-cd-search-menu=\"1\"] input::placeholder {\n  color: #7D7D7D !important;\n}\n\n[data-radix-menu-content][data-cd-search-menu=\"1\"] [role=\"menuitem\"] {\n  min-height: 32px !important;\n  padding: 5px 9px !important;\n  border-radius: 8px !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 400 !important;\n  color: #E2E2E2 !important;\n}\n\n[data-radix-menu-content][data-cd-search-menu=\"1\"] [role=\"separator\"],\n[data-radix-menu-content][data-cd-search-menu=\"1\"] .border-t {\n  border-color: rgba(255, 255, 255, 0.07) !important;\n}\n\n[data-radix-menu-content] [role=\"group\"] {\n  padding-bottom: 4px !important;\n}\n\n[data-radix-menu-content] [role=\"menuitem\"]:not(.ResetToDefault-niy99b):not(.FastModeToggle-qGLhyE):not(.ViewToggle-pjFOrG):not(.SliderKeyboardControl-wao2b_) {\n  min-height: 30px !important;\n  padding-inline: 10px !important;\n  border-radius: 8px !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 400 !important;\n  color: var(--cd-ink-1) !important;\n}\n\n.ResetToDefault-niy99b,\n.FastModeToggle-qGLhyE {\n  width: 32px !important;\n  height: 32px !important;\n  min-width: 32px !important;\n  min-height: 32px !important;\n  padding: 0 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  border-radius: 8px !important;\n  box-sizing: border-box !important;\n  overflow: visible !important;\n}\n\n.ResetToDefault-niy99b > [data-menu-row-content=\"true\"],\n.FastModeToggle-qGLhyE > [data-menu-row-content=\"true\"] {\n  width: 100% !important;\n  height: 100% !important;\n  justify-content: center !important;\n  align-items: center !important;\n  padding: 0 !important;\n  gap: 0 !important;\n  background: transparent !important;\n}\n\n.ResetToDefault-niy99b span.truncate,\n.FastModeToggle-qGLhyE span.truncate {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 100% !important;\n  height: 100% !important;\n  overflow: visible !important;\n}\n\n.ResetToDefault-niy99b:hover,\n.ResetToDefault-niy99b[data-highlighted],\n.ResetToDefault-niy99b[data-state=\"open\"],\n.FastModeToggle-qGLhyE:hover,\n.FastModeToggle-qGLhyE[data-highlighted],\n.FastModeToggle-qGLhyE[data-state=\"open\"],\n.ViewToggle-pjFOrG:hover,\n.ViewToggle-pjFOrG[data-highlighted],\n.ViewToggle-pjFOrG[data-state=\"open\"] {\n  background-color: transparent !important;\n}\n\n.ResetToDefaultContent-WfiETy,\n.FastModeToggleContent-oM5Eti {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 28px !important;\n  height: 28px !important;\n  border-radius: 8px !important;\n  padding: 0 !important;\n  background-color: transparent !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\n.ResetToDefault-niy99b:not([data-disabled]):hover .ResetToDefaultContent-WfiETy,\n.ResetToDefault-niy99b[data-highlighted] .ResetToDefaultContent-WfiETy,\n.FastModeToggle-qGLhyE:not([data-disabled]):hover .FastModeToggleContent-oM5Eti,\n.FastModeToggle-qGLhyE[data-highlighted] .FastModeToggleContent-oM5Eti,\n.ViewToggle-pjFOrG:not([data-disabled]):hover .ViewToggleContent-W0th2p,\n.ViewToggle-pjFOrG[data-highlighted] .ViewToggleContent-W0th2p {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n}\n\n.FastModeToggle-qGLhyE[aria-checked=\"true\"] {\n  color: #4795EE !important;\n}\n\n.HeaderShortcuts-bZb9rG[data-orbit=\"true\"] {\n  --shortcut-active-color: #E6A868 !important;\n}\n\n.ViewToggle-pjFOrG {\n  padding: 0 !important;\n  border-radius: 8px !important;\n}\n\n.ViewToggleContent-W0th2p {\n  border-radius: 8px !important;\n  padding: 4px 10px !important;\n  transition: background-color 50ms var(--cd-ease) !important;\n}\n\n.SliderKeyboardControl-wao2b_ {\n  padding: 0 !important;\n  min-height: 0 !important;\n  background-color: transparent !important;\n}\n\n[data-cd-lift-pill=\"1\"][data-side=\"top\"] {\n  position: relative !important;\n  top: -50px !important;\n}\n\n.Track-eoFI82 {\n  background: rgba(255, 255, 255, 0.10) !important;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06) !important;\n}\n\n.Range-CJS9gM {\n  background-color: var(--cd-accent) !important;\n  background-image: none !important;\n}\n\n.Root-MhaajB[data-fast-mode=\"true\"] .Range-CJS9gM {\n  background-color: var(--cd-accent-hover) !important;\n  background-image: linear-gradient(90deg, #B55434 0%, #4795EE 100%) !important;\n}\n\n.Root-MhaajB[data-orbit=\"true\"] .Range-CJS9gM {\n  background-color: #4795EE !important;\n  background-image: linear-gradient(90deg, #B55434 0%, #4795EE 52%, #E6A868 100%) !important;\n}\n\n.Fill-cLAqBM {\n  background: linear-gradient(90deg, #B25031 0%, #4795EE 55%, #E6A868 100%) !important;\n}\n\n.TintedMask-okl5cz::before {\n  background: linear-gradient(90deg, #8F3D22 0% 20%, #E8B174 43%, #B85636 65% 84%, #E8B174 100%) !important;\n}\n\n.FastTrackParticles-a2HMle .TrackParticle-S3uVaU {\n  width: 2.5px !important;\n  height: 2.5px !important;\n  background: rgba(255, 246, 238, 0.68) !important;\n  box-shadow: 0 0 4px rgba(255, 236, 218, 0.34) !important;\n}\n\n.TrackParticles-_dFYGl .TrackParticle-S3uVaU {\n  background: rgba(255, 244, 224, 0.80) !important;\n  box-shadow: 0 0 5px rgba(230, 168, 104, 0.45) !important;\n}\n\n.Thumb-hwJ5wX {\n  background: #F5F5F5 !important;\n  border: 1px solid rgba(0, 0, 0, 0.24) !important;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.42) !important;\n}\n\n.ViewToggleEffortLabel-mpNoee[data-accent=\"true\"] {\n  color: #FFFFFF !important;\n}\n\n.ViewToggleEffortLabel-mpNoee[data-maximum=\"true\"],\n.ViewToggleEffortLabel-mpNoee[data-merged-highlight=\"true\"],\n.ModelPickerTriggerEffortText-A0zjPh[data-reasoning-effort=\"ultra\"],\n.FittedEffortLabel-_xAEL7[data-reasoning-effort=\"ultra\"],\n.FittedEffort-azuwm7[data-reasoning-effort=\"ultra\"],\n.LockedEffort-LmKfv6[data-reasoning-effort=\"ultra\"] {\n  color: #E28E70 !important;\n}\n\n.ViewToggleEffortLabel-mpNoee[data-orbit=\"true\"],\n.ModelPickerTriggerEffortText-A0zjPh[data-reasoning-effort=\"persistent\"],\n.FittedEffortLabel-_xAEL7[data-reasoning-effort=\"persistent\"],\n.FittedEffort-azuwm7[data-reasoning-effort=\"persistent\"],\n.LockedEffort-LmKfv6[data-reasoning-effort=\"persistent\"] {\n  color: #E6A868 !important;\n}\n\n[data-radix-menu-content] [role=\"menuitem\"][data-reasoning-slider=\"true\"],\n[data-radix-menu-content] [role=\"menuitem\"][data-reasoning-slider=\"true\"]:hover,\n[data-radix-menu-content] [role=\"menuitem\"][data-reasoning-slider=\"true\"][data-highlighted],\n.SliderKeyboardControl-wao2b_:hover,\n.SliderKeyboardControl-wao2b_[data-highlighted] {\n  background-color: transparent !important;\n}\n\n[data-side=\"top\"][data-align=\"start\"] { transform-origin: bottom left !important; }\n[data-side=\"top\"][data-align=\"center\"] { transform-origin: bottom center !important; }\n[data-side=\"top\"][data-align=\"end\"] { transform-origin: bottom right !important; }\n[data-side=\"bottom\"][data-align=\"start\"] { transform-origin: top left !important; }\n[data-side=\"bottom\"][data-align=\"center\"] { transform-origin: top center !important; }\n[data-side=\"bottom\"][data-align=\"end\"] { transform-origin: top right !important; }\n[data-side=\"left\"] { transform-origin: right center !important; }\n[data-side=\"right\"] { transform-origin: left center !important; }\n\n[role=\"menu\"] [role=\"menuitem\"],\n[role=\"listbox\"] [role=\"option\"] {\n  min-height: 32px !important;\n  border-radius: 8px !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  transition: none !important;\n}\n\n[role=\"menu\"] [role=\"menuitem\"]:not(.ViewToggle-pjFOrG):not(.FastModeToggle-qGLhyE):not(.ResetToDefault-niy99b):not(.SliderKeyboardControl-wao2b_)[data-highlighted],\n[role=\"menu\"] [role=\"menuitem\"]:not(.ViewToggle-pjFOrG):not(.FastModeToggle-qGLhyE):not(.ResetToDefault-niy99b):not(.SliderKeyboardControl-wao2b_):hover,\n[role=\"listbox\"] [role=\"option\"][data-highlighted],\n[role=\"listbox\"] [role=\"option\"]:hover {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  color: #FFFFFF !important;\n}\n\n[role=\"tooltip\"],\n.Tooltip-sLfqIo,\n[data-radix-tooltip-content] {\n  background-color: var(--cd-surface-3) !important;\n  background-image: none !important;\n  color: var(--cd-ink-1) !important;\n  border: 1px solid var(--cd-border-subtle) !important;\n  border-radius: 7px !important;\n  padding: 5px 9px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  box-shadow: var(--cd-shadow-popover) !important;\n  animation: none !important;\n  transition: none !important;\n}\n\n[data-radix-menu-content],\n[data-radix-popover-content],\n[data-radix-menu-content][data-state=\"closed\"],\n[data-radix-popover-content][data-state=\"closed\"],\n[data-radix-tooltip-content][data-state=\"closed\"] {\n  animation: none !important;\n  transition: none !important;\n}\n\n@keyframes cd-dialog-in {\n  from {\n    opacity: 0.96;\n    transform: translateY(3px) scale(0.995);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n\n@keyframes cd-backdrop-in {\n  from { opacity: 0.92; }\n  to { opacity: 1; }\n}\n\n[role=\"dialog\"]:not([data-state=\"closed\"]),\n.codex-dialog:not([data-state=\"closed\"]),\n.Modal-jjEbVG:not([data-state=\"closed\"]),\n.settings-dialog:not([data-state=\"closed\"]),\n.command-menu-dialog [cmdk-root],\n.command-menu-dialog [data-cmdk-root],\n.unified-search-dialog [cmdk-root] {\n  background-color: var(--cd-surface-2) !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.09) !important;\n  border-radius: 16px !important;\n  box-shadow: var(--cd-shadow-dialog) !important;\n  color: var(--cd-ink-1) !important;\n  font-family: var(--cd-sans) !important;\n  animation: cd-dialog-in 120ms var(--cd-ease-out) both;\n}\n\n[role=\"dialog\"][data-state=\"closed\"],\n.codex-dialog[data-state=\"closed\"],\n.Modal-jjEbVG[data-state=\"closed\"],\n.settings-dialog[data-state=\"closed\"],\n[data-radix-dialog-overlay][data-state=\"closed\"] {\n  animation: none !important;\n  transition: none !important;\n}\n\n.command-menu-dialog[role=\"dialog\"] [cmdk-root],\n.command-menu-dialog[role=\"dialog\"] [data-cmdk-root],\n.unified-search-dialog[role=\"dialog\"] [cmdk-root],\n.unified-search-dialog[role=\"dialog\"] [data-cmdk-root] {\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  animation: none !important;\n}\n\n.unified-search-dialog [cmdk-item][data-selected=\"true\"],\n.unified-search-dialog [cmdk-item][aria-selected=\"true\"],\n.command-menu-dialog [cmdk-item][data-selected=\"true\"],\n.command-menu-dialog [cmdk-item][aria-selected=\"true\"] {\n  background-color: #2E2E2E !important;\n  border-radius: 8px !important;\n  color: #F5F5F5 !important;\n}\n\n.unified-search-dialog [role=\"tab\"][aria-selected=\"true\"],\n.command-menu-dialog [role=\"tab\"][aria-selected=\"true\"],\n.unified-search-dialog footer button[aria-selected=\"true\"],\n.unified-search-dialog button[aria-selected=\"true\"] {\n  background-color: #272E3B !important;\n  border-radius: 8px !important;\n  color: #F5F5F5 !important;\n}\n\n[data-radix-popper-content-wrapper] button.rounded-xl,\n[data-radix-menu-content] [role=\"menuitem\"].rounded-xl,\n[data-radix-popover-content] [role=\"option\"].rounded-xl {\n  border-radius: 8px !important;\n}\n\n.codex-dialog .DialogViewport-LhzIWW {\n  height: auto !important;\n  overflow: visible !important;\n}\n\n.codex-dialog-overlay,\n.settings-dialog-backdrop,\n.ModalBackdrop-pe1l3v,\n[data-state=\"open\"][data-radix-dialog-overlay] {\n  background-color: rgba(0, 0, 0, 0.56) !important;\n  backdrop-filter: none !important;\n  animation: cd-backdrop-in 90ms ease both;\n}\n\n[role=\"dialog\"] .SegmentedControl-QpvYX9,\n.codex-dialog .SegmentedControl-QpvYX9 {\n  background-color: #1A1A1A !important;\n  border: 1px solid rgba(255, 255, 255, 0.07) !important;\n  box-shadow: none !important;\n}\n\n[role=\"dialog\"] .SegmentedControlThumb-q65vDK,\n.codex-dialog .SegmentedControlThumb-q65vDK {\n  background-color: #2F2F2F !important;\n  border: 1px solid rgba(255, 255, 255, 0.07) !important;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28) !important;\n}\n\n[role=\"dialog\"] .SegmentedControlOption-y4aI7a,\n.codex-dialog .SegmentedControlOption-y4aI7a {\n  color: #9E9E9E !important;\n}\n\n[role=\"dialog\"] .SegmentedControlOption-y4aI7a[data-state=\"on\"],\n[role=\"dialog\"] .SegmentedControlOption-y4aI7a[aria-checked=\"true\"],\n.codex-dialog .SegmentedControlOption-y4aI7a[data-state=\"on\"],\n.codex-dialog .SegmentedControlOption-y4aI7a[aria-checked=\"true\"] {\n  color: #F3F3F3 !important;\n}\n\n[role=\"dialog\"] .SegmentedControlOption-y4aI7a:hover,\n.codex-dialog .SegmentedControlOption-y4aI7a:hover {\n  color: #EDEDED !important;\n}\n\n[role=\"dialog\"] input:not([type=\"hidden\"]):not([type=\"checkbox\"]):not([type=\"radio\"]):not([cmdk-input]):not(.bg-transparent),\n[role=\"dialog\"] textarea,\n.codex-dialog input:not([type=\"hidden\"]):not([type=\"checkbox\"]):not([type=\"radio\"]):not([cmdk-input]):not(.bg-transparent),\n.codex-dialog textarea {\n  background-color: #0E0F13 !important;\n  border-color: rgba(255, 255, 255, 0.11) !important;\n  border-radius: 10px !important;\n  color: #F0F0F0 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  box-shadow: none !important;\n  outline: none !important;\n}\n\n[role=\"dialog\"] input:not([type=\"hidden\"]):not([type=\"checkbox\"]):not([type=\"radio\"]):not([cmdk-input]):not(.bg-transparent):focus,\n[role=\"dialog\"] textarea:focus,\n.codex-dialog input:not([type=\"hidden\"]):not([type=\"checkbox\"]):not([type=\"radio\"]):not([cmdk-input]):not(.bg-transparent):focus,\n.codex-dialog textarea:focus {\n  background-color: #171717 !important;\n  border-color: rgba(255, 255, 255, 0.28) !important;\n  box-shadow: none !important;\n  outline: none !important;\n}\n\n[role=\"dialog\"] input.bg-transparent,\n.codex-dialog input.bg-transparent {\n  background-color: transparent !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  outline: none !important;\n  color: #F2F2F2 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n}\n\n[role=\"dialog\"] input::placeholder,\n[role=\"dialog\"] textarea::placeholder,\n.codex-dialog input::placeholder,\n.codex-dialog textarea::placeholder {\n  color: #6E6E6E !important;\n  opacity: 1 !important;\n}\n\n.codex-dialog form > header {\n  padding: 18px 52px 10px 20px !important;\n  min-height: 52px !important;\n}\n\n.codex-dialog form > header h2,\n[role=\"dialog\"] > div > form > header h2 {\n  font-family: var(--cd-sans) !important;\n  font-size: 17px !important;\n  line-height: 24px !important;\n  font-weight: 600 !important;\n  letter-spacing: -0.015em !important;\n  color: #F5F5F5 !important;\n}\n\n.codex-dialog form > div.overflow-y-auto {\n  padding: 6px 20px 4px !important;\n}\n\n.codex-dialog form label,\n.codex-dialog form .section-zmz5Xf span.font-medium {\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  color: #D4D4D4 !important;\n}\n\n.codex-dialog .bg-primary-soft.border-default.rounded-xl,\n[role=\"dialog\"] .bg-primary-soft.border-default.rounded-xl {\n  background-color: #0E0F13 !important;\n  border: 1px solid rgba(255, 255, 255, 0.11) !important;\n  border-radius: 10px !important;\n  height: 40px !important;\n  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.22) !important;\n  transition: border-color 120ms var(--cd-ease) !important;\n}\n\n.codex-dialog .bg-primary-soft.border-default.rounded-xl:focus-within,\n[role=\"dialog\"] .bg-primary-soft.border-default.rounded-xl:focus-within {\n  background-color: #171717 !important;\n  border-color: rgba(255, 255, 255, 0.28) !important;\n  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.24) !important;\n}\n\n.codex-dialog .bg-primary-soft.border-default.rounded-xl > button.border-e-border,\n[role=\"dialog\"] .bg-primary-soft.border-default.rounded-xl > button.border-e-border {\n  background-color: transparent !important;\n  border-color: transparent !important;\n  border-right-color: rgba(255, 255, 255, 0.08) !important;\n  color: #B8B8B8 !important;\n}\n\n.codex-dialog .bg-primary-soft.border-default.rounded-xl > button.border-e-border:hover,\n[role=\"dialog\"] .bg-primary-soft.border-default.rounded-xl > button.border-e-border:hover {\n  background-color: rgba(255, 255, 255, 0.06) !important;\n  color: #F5F5F5 !important;\n}\n\n.codex-dialog .section-zmz5Xf {\n  padding-top: 14px !important;\n  gap: 8px !important;\n}\n\n.codex-dialog .bg-primary-soft.border-default.rounded-lg,\n[role=\"dialog\"] .bg-primary-soft.border-default.rounded-lg {\n  background-color: #1A1A1A !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  border-radius: 12px !important;\n}\n\n.codex-dialog .section-zmz5Xf button[aria-label=\"Project device\"] {\n  font-size: 13px !important;\n  line-height: 18px !important;\n  color: #A0A0A0 !important;\n}\n\n.codex-dialog .section-zmz5Xf button[aria-label=\"Project device\"]:hover {\n  color: #EDEDED !important;\n}\n\n.codex-dialog .section-zmz5Xf button[aria-label=\"Project device\"] svg {\n  color: #888888 !important;\n}\n\n.codex-dialog .section-zmz5Xf button.rounded-full,\n[role=\"dialog\"] button.rounded-full.bg-text\\/5 {\n  min-height: 30px !important;\n  height: 30px !important;\n  padding: 0 12px !important;\n  gap: 6px !important;\n  border-radius: 8px !important;\n  background-color: #252939 !important;\n  border: 1px solid rgba(255, 255, 255, 0.11) !important;\n  color: #ECECEC !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n}\n\n.codex-dialog .section-zmz5Xf button.rounded-full:hover,\n[role=\"dialog\"] button.rounded-full.bg-text\\/5:hover {\n  background-color: #323232 !important;\n  border-color: rgba(255, 255, 255, 0.18) !important;\n  color: #FFFFFF !important;\n}\n\n.codex-dialog aside.bg-background-secondary-soft-alpha,\n[role=\"dialog\"] aside.bg-background-secondary-soft-alpha {\n  background-color: rgba(255, 255, 255, 0.03) !important;\n  border: 1px solid rgba(255, 255, 255, 0.07) !important;\n  border-radius: 12px !important;\n  padding: 12px 14px !important;\n  gap: 10px !important;\n  margin-top: 14px !important;\n}\n\n.codex-dialog aside.bg-background-secondary-soft-alpha svg,\n[role=\"dialog\"] aside.bg-background-secondary-soft-alpha svg {\n  color: #8E8E8E !important;\n}\n\n.codex-dialog aside.bg-background-secondary-soft-alpha p,\n[role=\"dialog\"] aside.bg-background-secondary-soft-alpha p {\n  font-size: 13px !important;\n  line-height: 18px !important;\n  color: #9E9E9E !important;\n}\n\n.codex-dialog form > footer {\n  padding: 14px 20px 18px !important;\n  margin-top: 14px !important;\n  border-top: 1px solid rgba(255, 255, 255, 0.06) !important;\n}\n\n.codex-dialog form > footer button.rounded-button-action {\n  min-height: 34px !important;\n  height: 34px !important;\n  padding: 0 10px !important;\n  margin-left: -10px !important;\n  border-radius: 8px !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  color: #B4B4B4 !important;\n}\n\n.codex-dialog form > footer button.rounded-button-action:hover,\n.codex-dialog form > footer button.rounded-button-action[data-state=\"open\"] {\n  background-color: rgba(255, 255, 255, 0.06) !important;\n  color: #F2F2F2 !important;\n}\n\n[role=\"dialog\"] th,\n[role=\"dialog\"] td,\n.codex-dialog th,\n.codex-dialog td {\n  border-color: rgba(255, 255, 255, 0.08) !important;\n}\n\n[role=\"dialog\"] button.border-default:not(.bg-primary-solid):not(.SegmentedControlOption-y4aI7a),\n.codex-dialog button.border-default:not(.bg-primary-solid):not(.SegmentedControlOption-y4aI7a) {\n  background-color: #2B2B2B !important;\n  border-color: rgba(255, 255, 255, 0.11) !important;\n  color: #ECECEC !important;\n  box-shadow: none !important;\n}\n\n[role=\"dialog\"] button.border-default:not(.bg-primary-solid):not(.SegmentedControlOption-y4aI7a):hover,\n.codex-dialog button.border-default:not(.bg-primary-solid):not(.SegmentedControlOption-y4aI7a):hover {\n  background-color: #353535 !important;\n  border-color: rgba(255, 255, 255, 0.18) !important;\n  color: #FFFFFF !important;\n}\n\n[role=\"dialog\"] button.bg-primary-solid,\n.codex-dialog button.bg-primary-solid {\n  background-color: #EFEFEF !important;\n  border-color: transparent !important;\n  border-radius: 8px !important;\n  min-height: 34px !important;\n  height: 34px !important;\n  padding: 0 16px !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  color: #0E0F13 !important;\n}\n\n[role=\"dialog\"] button.bg-primary-solid:not(:disabled):not([aria-disabled=\"true\"]):hover,\n.codex-dialog button.bg-primary-solid:not(:disabled):not([aria-disabled=\"true\"]):hover {\n  background-color: #FFFFFF !important;\n  color: #141414 !important;\n}\n\n[role=\"dialog\"] button.bg-primary-solid:disabled,\n[role=\"dialog\"] button.bg-primary-solid[aria-disabled=\"true\"],\n.codex-dialog button.bg-primary-solid:disabled,\n.codex-dialog button.bg-primary-solid[aria-disabled=\"true\"] {\n  background-color: #2B2B2B !important;\n  border-color: rgba(255, 255, 255, 0.06) !important;\n  color: #6E6E6E !important;\n  opacity: 1 !important;\n}\n\n[role=\"dialog\"] button[aria-label*=\"Close\" i],\n.codex-dialog button[aria-label*=\"Close\" i],\n.codex-dialog > button.absolute.top-4.right-4,\n[role=\"dialog\"] > button.absolute.top-4.right-4 {\n  color: #8E8E8E !important;\n  border-radius: 8px !important;\n  width: 28px !important;\n  height: 28px !important;\n  padding: 0 !important;\n  top: 14px !important;\n  right: 14px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n}\n\n[role=\"dialog\"] button[aria-label*=\"Close\" i]:hover,\n.codex-dialog button[aria-label*=\"Close\" i]:hover,\n.codex-dialog > button.absolute.top-4.right-4:hover,\n[role=\"dialog\"] > button.absolute.top-4.right-4:hover {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  color: #F3F3F3 !important;\n}\n\nhtml[data-cd-window-hidden=\"1\"] [role=\"dialog\"],\nhtml[data-cd-window-hidden=\"1\"] .codex-dialog,\nhtml[data-cd-window-hidden=\"1\"] .Modal-jjEbVG,\nhtml[data-cd-window-hidden=\"1\"] .settings-dialog,\nhtml[data-cd-window-hidden=\"1\"] .command-menu-dialog [cmdk-root],\nhtml[data-cd-window-hidden=\"1\"] .command-menu-dialog [data-cmdk-root],\nhtml[data-cd-window-hidden=\"1\"] .unified-search-dialog [cmdk-root],\nhtml[data-cd-window-hidden=\"1\"] .cd-txt-modal,\nhtml[data-cd-window-hidden=\"1\"] .codex-dialog-overlay,\nhtml[data-cd-window-hidden=\"1\"] .settings-dialog-backdrop,\nhtml[data-cd-window-hidden=\"1\"] .ModalBackdrop-pe1l3v,\nhtml[data-cd-window-hidden=\"1\"] [data-state=\"open\"][data-radix-dialog-overlay],\nhtml[data-cd-win-unfocused=\"1\"] [role=\"dialog\"],\nhtml[data-cd-win-unfocused=\"1\"] .codex-dialog,\nhtml[data-cd-win-unfocused=\"1\"] .Modal-jjEbVG,\nhtml[data-cd-win-unfocused=\"1\"] .settings-dialog,\nhtml[data-cd-win-unfocused=\"1\"] .command-menu-dialog [cmdk-root],\nhtml[data-cd-win-unfocused=\"1\"] .command-menu-dialog [data-cmdk-root],\nhtml[data-cd-win-unfocused=\"1\"] .unified-search-dialog [cmdk-root],\nhtml[data-cd-win-unfocused=\"1\"] .cd-txt-modal,\nhtml[data-cd-win-unfocused=\"1\"] .codex-dialog-overlay,\nhtml[data-cd-win-unfocused=\"1\"] .settings-dialog-backdrop,\nhtml[data-cd-win-unfocused=\"1\"] .ModalBackdrop-pe1l3v,\nhtml[data-cd-win-unfocused=\"1\"] [data-state=\"open\"][data-radix-dialog-overlay] {\n  animation: none !important;\n  opacity: 1 !important;\n  transform: none !important;\n}\n\n.settings-dialog-sidebar {\n  background-color: var(--cd-surface-1) !important;\n  border-right: 1px solid var(--cd-border-subtle) !important;\n}\n\n.settings-dialog-nav-list button,\n.settings-dialog-nav-list a {\n  min-height: 32px !important;\n  border-radius: 8px !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  color: var(--cd-ink-2) !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\n.settings-dialog-nav-list button:hover,\n.settings-dialog-nav-list a:hover {\n  background-color: var(--cd-surface-hover) !important;\n  color: var(--cd-ink-1) !important;\n}\n\n.settings-dialog-nav-list button[aria-selected=\"true\"],\n.settings-dialog-nav-list button[data-active=\"true\"],\n.settings-dialog-nav-list button[aria-current=\"page\"] {\n  background-color: var(--cd-surface-selected) !important;\n  color: #FFFFFF !important;\n}\n\n.settings-dialog-panel-header {\n  border-bottom: 1px solid var(--cd-border-subtle) !important;\n  color: var(--cd-ink-1) !important;\n}\n\n[role=\"switch\"] {\n  border-radius: 9999px !important;\n  padding: 0 !important;\n  overflow: hidden !important;\n  background-color: var(--cd-switch-bg) !important;\n  border: 1px solid var(--cd-switch-border) !important;\n  box-shadow: none !important;\n  transition: background-color 85ms var(--cd-ease), border-color 85ms var(--cd-ease) !important;\n}\n\n[role=\"switch\"] > span {\n  border-radius: 9999px !important;\n  background-color: transparent !important;\n}\n\n[role=\"switch\"][aria-checked=\"true\"],\n[role=\"switch\"][data-state=\"checked\"] {\n  background-color: var(--cd-accent) !important;\n  border-color: transparent !important;\n}\n\n[role=\"switch\"][aria-checked=\"true\"]:hover,\n[role=\"switch\"][data-state=\"checked\"]:hover {\n  background-color: var(--cd-accent-hover) !important;\n}\n\nhtml[data-cd-singlebar=\"1\"][data-cd-settings-page=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menuitem\"] {\n  color: #464646 !important;\n}\n\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel {\n  background-color: var(--cd-surface-1) !important;\n  border-right: 1px solid var(--cd-border-subtle) !important;\n}\n\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-settings-panel-slug],\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-sidebar-cycle-item],\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel a[data-sidebar-cycle-item] {\n  min-height: 32px !important;\n  height: 32px !important;\n  border-radius: 8px !important;\n  padding: 6px 10px !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  color: #C8C7C4 !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  transition: none !important;\n}\n\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-settings-panel-slug]:hover,\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-sidebar-cycle-item]:hover,\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel a[data-sidebar-cycle-item]:hover {\n  background-color: #272727 !important;\n  color: #EDEDED !important;\n}\n\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-settings-panel-slug][aria-current=\"page\"],\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-sidebar-cycle-item][aria-current=\"page\"],\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel a[data-sidebar-cycle-item][aria-current=\"page\"] {\n  background-color: #2D2D2D !important;\n  color: #F5F5F5 !important;\n  font-weight: 400 !important;\n}\n\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel input[type=\"text\"],\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel input[type=\"search\"],\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel input:not([type]) {\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  color: var(--cd-ink-1) !important;\n}\n\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel .border-primary-outline {\n  height: 32px !important;\n  min-height: 32px !important;\n  border-radius: 8px !important;\n  background-color: #262626 !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  box-shadow: none !important;\n  padding: 0 10px !important;\n}\n\nhtml[data-cd-settings-page=\"1\"] .app-shell-left-panel .border-primary-outline:focus-within {\n  background-color: #262A34 !important;\n  border-color: rgba(255, 255, 255, 0.16) !important;\n}\n\n[data-settings-panel] {\n  background-color: var(--cd-surface-0) !important;\n  color: var(--cd-ink-1) !important;\n  font-family: var(--cd-sans) !important;\n}\n\n[data-settings-panel] > div {\n  background-color: var(--cd-surface-0) !important;\n  border-radius: 0 !important;\n}\n\n[data-settings-panel] .overflow-y-auto::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n\n[data-settings-panel] .overflow-y-auto::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n[data-settings-panel] .overflow-y-auto::-webkit-scrollbar-button {\n  display: none !important;\n  width: 0 !important;\n  height: 0 !important;\n}\n\n[data-settings-panel] .overflow-y-auto::-webkit-scrollbar-thumb {\n  background-color: rgba(255, 255, 255, 0.14);\n  border-radius: 999px;\n}\n\n[data-settings-panel] header h1,\n[data-settings-panel] h1.heading-lg {\n  font-family: var(--cd-sans) !important;\n  font-size: 22px !important;\n  line-height: 28px !important;\n  font-weight: 600 !important;\n  letter-spacing: -0.015em !important;\n  color: #FFFFFF !important;\n}\n\n[data-settings-panel] header .text-secondary {\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 19px !important;\n  font-weight: 400 !important;\n  color: var(--cd-ink-3) !important;\n}\n\n[data-settings-panel] section {\n  gap: 0 !important;\n}\n\n[data-settings-panel] section > div:first-child {\n  border-bottom: 0 !important;\n  min-height: 0 !important;\n  padding: 0 2px 8px 2px !important;\n}\n\n[data-settings-panel] section > div:first-child .font-medium,\n[data-settings-panel] section > div:first-child h2 {\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 600 !important;\n  color: var(--cd-ink-2) !important;\n  letter-spacing: 0 !important;\n}\n\n[data-settings-panel] section > div:nth-child(2) {\n  background-color: var(--cd-settings-card-bg) !important;\n  border: 1px solid var(--cd-settings-card-border) !important;\n  border-radius: 12px !important;\n  padding: 0 16px !important;\n  overflow: hidden !important;\n}\n\n[data-settings-panel] section > div:nth-child(2) > div {\n  padding-top: 13px !important;\n  padding-bottom: 13px !important;\n  border-color: rgba(255, 255, 255, 0.06) !important;\n}\n\n[data-settings-panel] section > div:nth-child(2) > div.border,\n[data-settings-panel] section > div:nth-child(2) > div.ring-1,\n[data-settings-panel] section > div:nth-child(2) > div[class*=\"ring-\"] {\n  border-color: transparent !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n  --tw-ring-offset-shadow: 0 0 #0000 !important;\n  border-radius: 0 !important;\n  padding-inline: 0 !important;\n}\n\n[data-settings-panel] section > div:nth-child(2) > div::after {\n  background-color: rgba(255, 255, 255, 0.06) !important;\n}\n\n[data-settings-panel] section .text-default,\n[data-settings-panel] section label {\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 500 !important;\n  color: #F2F2F2 !important;\n}\n\n[data-settings-panel] section .text-secondary,\n[data-settings-panel] section .text-tertiary,\n[data-settings-panel] section p {\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 19px !important;\n  font-weight: 400 !important;\n  color: #969696 !important;\n}\n\n[data-settings-panel] section a[href] {\n  color: #E28E70 !important;\n}\n\n[data-settings-panel] section a[href]:hover {\n  color: #EEA388 !important;\n}\n\n[data-settings-panel] button:not([role=\"switch\"]):not([role=\"radio\"]):not([data-settings-close]):not([aria-label*=\"Close\" i]):not([aria-label*=\"关闭\"]):not([aria-label*=\"閉じる\"]):not([aria-label*=\"닫기\"]):not(.underline):not(.inline):not([data-variant=\"link\"]) {\n  min-height: 30px !important;\n  border-radius: 8px !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 400 !important;\n  text-box: normal !important;\n  text-box-trim: none !important;\n  transition: background-color 50ms var(--cd-ease), border-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\n[data-settings-panel] section button:not([role=\"switch\"]):not([role=\"radio\"]):not([data-settings-close]):not([aria-label*=\"Close\" i]):not([aria-label*=\"关闭\"]):not([aria-label*=\"閉じる\"]):not([aria-label*=\"닫기\"]):not(.underline):not(.inline):not([data-variant=\"link\"]),\n[data-settings-panel] button[aria-haspopup],\n[data-settings-panel] button[role=\"combobox\"],\n[data-settings-panel] button[data-variant=\"outline\"],\n[data-settings-panel] button[data-variant=\"secondary\"] {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  white-space: nowrap !important;\n  background-color: var(--cd-settings-btn-bg) !important;\n  border: 1px solid var(--cd-settings-btn-border) !important;\n  color: var(--cd-settings-btn-fg) !important;\n  box-shadow: none !important;\n  padding-inline: 11px !important;\n}\n\n[data-settings-panel] section button:not([role=\"switch\"]):not([role=\"radio\"]):not([data-settings-close]):not([aria-label*=\"Close\" i]):not([aria-label*=\"关闭\"]):not([aria-label*=\"閉じる\"]):not([aria-label*=\"닫기\"]):not(.underline):not(.inline):not([data-variant=\"link\"]):hover,\n[data-settings-panel] button[aria-haspopup]:hover,\n[data-settings-panel] button[role=\"combobox\"]:hover,\n[data-settings-panel] button[data-variant=\"outline\"]:hover,\n[data-settings-panel] button[data-variant=\"secondary\"]:hover {\n  background-color: var(--cd-settings-btn-hover) !important;\n  border-color: var(--cd-settings-btn-hover-border) !important;\n  color: var(--cd-settings-btn-hover-fg) !important;\n}\n\n[data-settings-panel] section p button,\n[data-settings-panel] section .text-secondary button,\n[data-settings-panel] section .text-tertiary button,\n[data-settings-panel] section .text-codex-description button,\n[data-settings-panel] section button.underline,\n[data-settings-panel] section button.inline,\n[data-settings-panel] section button[class*=\"underline\"] {\n  display: inline !important;\n  min-height: 0 !important;\n  height: auto !important;\n  padding: 0 !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n  color: #E28E70 !important;\n  text-decoration: underline !important;\n  text-underline-offset: 3px !important;\n  font-size: inherit !important;\n  line-height: inherit !important;\n}\n\n[data-settings-panel] section p button:hover,\n[data-settings-panel] section .text-secondary button:hover,\n[data-settings-panel] section .text-tertiary button:hover,\n[data-settings-panel] section .text-codex-description button:hover,\n[data-settings-panel] section button.underline:hover,\n[data-settings-panel] section button.inline:hover,\n[data-settings-panel] section button[class*=\"underline\"]:hover {\n  background-color: transparent !important;\n  border: 0 !important;\n  color: #EEA388 !important;\n}\n\n[data-settings-panel] input[type=\"text\"],\n[data-settings-panel] input[type=\"search\"],\n[data-settings-panel] textarea {\n  background-color: #1B1B1B !important;\n  border: 1px solid rgba(255, 255, 255, 0.10) !important;\n  border-radius: 8px !important;\n  color: var(--cd-ink-1) !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n}\n\n[data-settings-panel] [class*=\"border\"] > input[type=\"text\"],\n[data-settings-panel] [class*=\"border\"] > input[type=\"search\"],\n[data-settings-panel] [class*=\"rounded\"] > input[type=\"search\"],\n[data-settings-panel] section > div:nth-child(2) > textarea,\n[data-settings-panel] section > div:nth-child(2) > div > textarea {\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\n[data-settings-panel] input[type=\"text\"]:focus,\n[data-settings-panel] input[type=\"search\"]:focus,\n[data-settings-panel] textarea:focus {\n  border-color: rgba(255, 255, 255, 0.22) !important;\n  outline: none !important;\n  box-shadow: none !important;\n}\n\n[data-settings-panel] [role=\"radio\"],\n.settings-dialog [role=\"radio\"] {\n  border-radius: 10px !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  background-color: #212534 !important;\n}\n\n[data-settings-panel] [role=\"radio\"][aria-checked=\"true\"],\n[data-settings-panel] [role=\"radio\"][data-state=\"checked\"],\n.settings-dialog [role=\"radio\"][aria-checked=\"true\"],\n.settings-dialog [role=\"radio\"][data-state=\"checked\"] {\n  border-color: var(--cd-accent) !important;\n  background-color: rgba(0, 102, 204, 0.12) !important;\n}\n\n[data-panel-resize-handle-id],\n[role=\"separator\"][aria-orientation=\"vertical\"] {\n  transition: background-color 60ms var(--cd-ease) !important;\n}\n\n[data-panel-resize-handle-id]:hover,\n[data-panel-resize-handle-id][data-resize-handle-active] {\n  background-color: #585858 !important;\n}\n\n[data-codex-os=\"win32\"] [data-rail-chat-transcript],\n[data-codex-os=\"win32\"] [data-turn-transcript],\n[data-codex-os=\"win32\"] [data-user-message-bubble],\n[data-codex-os=\"win32\"] .app-shell-left-panel,\n[data-codex-os=\"win32\"] [data-sidebar-navigation-root],\n[data-codex-os=\"win32\"] [data-composer-body],\n[data-codex-os=\"win32\"] [data-radix-menu-content],\n[data-codex-os=\"win32\"] [data-settings-panel],\nhtml[data-cd-os=\"win\"] [data-rail-chat-transcript],\nhtml[data-cd-os=\"win\"] [data-turn-transcript],\nhtml[data-cd-os=\"win\"] [data-user-message-bubble],\nhtml[data-cd-os=\"win\"] .app-shell-left-panel,\nhtml[data-cd-os=\"win\"] [data-sidebar-navigation-root],\nhtml[data-cd-os=\"win\"] [data-composer-body],\nhtml[data-cd-os=\"win\"] [data-radix-menu-content],\nhtml[data-cd-os=\"win\"] [data-settings-panel] {\n  letter-spacing: 0 !important;\n  text-shadow: none !important;\n  font-variation-settings: normal !important;\n  font-synthesis: none !important;\n  -webkit-font-smoothing: subpixel-antialiased !important;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-frame] {\n  --app-shell-application-menu-height: 0px !important;\n  --app-shell-titlebar-height: 43px !important;\n  --app-shell-header-height: 43px !important;\n  --sidebar-navigation-header-height: 43px !important;\n  --height-toolbar: 43px !important;\n  --height-toolbar-sm: 43px !important;\n  --inset-toolbar: 43px !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] {\n  position: fixed !important;\n  top: 0 !important;\n  left: 0 !important;\n  right: auto !important;\n  width: var(--cd-sidebar-w, 268px) !important;\n  height: 43px !important;\n  min-height: 43px !important;\n  max-height: 43px !important;\n  box-sizing: border-box !important;\n  display: flex !important;\n  align-items: center !important;\n  padding: 0 6px 0 8px !important;\n  background-color: var(--cd-surface-1) !important;\n  background-image: none !important;\n  border-right: 1px solid var(--cd-border-subtle) !important;\n  border-bottom: 0 !important;\n  z-index: 45 !important;\n  -webkit-app-region: drag !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-frame][data-app-shell-sidebar-open=\"false\"] [data-cd-menubar-row=\"1\"] {\n  width: auto !important;\n  max-width: 292px !important;\n  background-color: var(--cd-surface-0) !important;\n  border-right: 0 !important;\n  border-bottom: 1px solid var(--cd-border-header) !important;\n}\n\nhtml[data-cd-singlebar=\"1\"][data-cd-home-page=\"1\"] [data-app-shell-frame][data-app-shell-sidebar-open=\"false\"] [data-cd-menubar-row=\"1\"] {\n  border-bottom: 0 !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-frame][data-app-shell-sidebar-open=\"false\"][data-app-shell-docking-peek=\"true\"] [data-cd-menubar-row=\"1\"] {\n  width: var(--cd-sidebar-w, 268px) !important;\n  max-width: none !important;\n  background-color: var(--cd-surface-1) !important;\n  border-right: 1px solid var(--cd-border-subtle) !important;\n  border-bottom: 0 !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] button,\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menubar\"],\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menuitem\"] {\n  -webkit-app-region: no-drag !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [data-app-shell-sidebar-trigger],\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [data-app-shell-sidebar-history] button {\n  width: 26px !important;\n  height: 26px !important;\n  min-width: 26px !important;\n  min-height: 26px !important;\n  border-radius: 6px !important;\n  color: var(--cd-ink-3) !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [data-app-shell-sidebar-trigger]:hover,\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [data-app-shell-sidebar-history] button:hover {\n  background-color: var(--cd-surface-hover) !important;\n  color: var(--cd-ink-1) !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menubar\"] {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 0 !important;\n  padding: 0 0 0 4px !important;\n  margin: 0 !important;\n  min-width: 0 !important;\n  overflow: hidden !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menuitem\"] {\n  height: 24px !important;\n  min-height: 24px !important;\n  padding: 0 5px !important;\n  border-radius: 5px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  color: #4A4A4A !important;\n  background-color: transparent !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"]:hover [role=\"menuitem\"],\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"]:focus-within [role=\"menuitem\"] {\n  color: #B4B4B4 !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menuitem\"]:hover,\nhtml[data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menuitem\"][data-state=\"open\"] {\n  background-color: var(--cd-surface-hover) !important;\n  color: #F0F0F0 !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-workspace-row=\"true\"] {\n  height: 100vh !important;\n  min-height: 100vh !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-sidebar-navigation-root] {\n  padding-top: 43px !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-frame][data-app-shell-sidebar-open=\"false\"] [data-app-shell-titlebar=\"true\"] {\n  padding-inline-start: 296px !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-frame][data-app-shell-sidebar-open=\"false\"] [data-app-shell-titlebar=\"true\"] [data-app-shell-main-titlebar=\"true\"] {\n  inset-inline-start: 296px !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-titlebar=\"true\"] {\n  height: 43px !important;\n  min-height: 43px !important;\n  max-height: 43px !important;\n  background-color: var(--cd-surface-0) !important;\n  background-image: none !important;\n  border-bottom: 1px solid var(--cd-border-header) !important;\n  box-shadow: none !important;\n  padding-inline-end: 144px !important;\n  box-sizing: border-box !important;\n  -webkit-app-region: drag !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-titlebar=\"true\"] [data-app-shell-main-titlebar=\"true\"] {\n  inset-inline-end: calc(144px + var(--app-shell-page-inline-end-inset, 0px)) !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-frame][data-app-shell-trailing-sidebar-visible=\"true\"] [data-app-shell-titlebar=\"true\"] [data-app-shell-main-titlebar=\"true\"] {\n  inset-inline-end: var(--app-shell-page-inline-end-inset, 0px) !important;\n}\n\n[data-app-shell-titlebar=\"true\"] {\n  background-color: var(--cd-surface-0) !important;\n  background-image: none !important;\n  border-bottom: 1px solid var(--cd-border-header) !important;\n  box-shadow: none !important;\n  font-family: var(--cd-sans) !important;\n  color: var(--cd-ink-1) !important;\n}\n\n[data-app-shell-titlebar=\"true\"] [data-app-shell-header-slot=\"end\"] {\n  padding-inline-end: 4px !important;\n}\n\n[data-app-shell-titlebar=\"true\"] [data-app-shell-header-slot=\"end\"] .inline-flex {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  pointer-events: auto !important;\n}\n\n[data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full,\n[role=\"group\"][aria-label=\"Composer mode\"] {\n  height: 30px !important;\n  min-height: 30px !important;\n  max-height: 30px !important;\n  width: 184px !important;\n  padding: 2px !important;\n  align-self: center !important;\n  align-items: stretch !important;\n  background-color: #212121 !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  box-shadow: none !important;\n  -webkit-app-region: no-drag !important;\n}\n\n[data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full .bg-background-mode-toggle-track,\n[role=\"group\"][aria-label=\"Composer mode\"] .bg-background-mode-toggle-track {\n  background-color: transparent !important;\n}\n\n[data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full [class*=\"indicator-\"],\n[role=\"group\"][aria-label=\"Composer mode\"] [class*=\"indicator-\"] {\n  height: 100% !important;\n  min-height: 24px !important;\n  align-self: stretch !important;\n  background-color: #272E3B !important;\n  border: 1px solid rgba(255, 255, 255, 0.085) !important;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.24) !important;\n  margin-block: 0 !important;\n}\n\n[data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full button,\n[role=\"group\"][aria-label=\"Composer mode\"] button {\n  height: 24px !important;\n  min-height: 24px !important;\n  padding: 0 18px !important;\n  border-radius: 999px !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  color: #8E8E8E !important;\n  position: relative !important;\n  z-index: 20 !important;\n  background-color: transparent !important;\n  text-box: normal !important;\n  text-box-trim: none !important;\n}\n\n[data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full button[aria-pressed=\"true\"],\n[data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full button[data-state=\"on\"],\n[data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full button[data-active=\"true\"],\n[role=\"group\"][aria-label=\"Composer mode\"] button[aria-pressed=\"true\"],\n[role=\"group\"][aria-label=\"Composer mode\"] button[data-state=\"on\"],\n[role=\"group\"][aria-label=\"Composer mode\"] button[data-active=\"true\"] {\n  color: #F5F5F5 !important;\n}\n\n[data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full button:hover,\n[role=\"group\"][aria-label=\"Composer mode\"] button:hover {\n  background-color: transparent !important;\n  color: #ECECEC !important;\n}\n\n[data-app-shell-titlebar=\"true\"] button,\n[data-app-shell-titlebar=\"true\"] [role=\"button\"] {\n  border-radius: 7px !important;\n  min-height: 28px !important;\n  height: 28px !important;\n  color: var(--cd-ink-2) !important;\n  -webkit-app-region: no-drag !important;\n  transition: background-color 50ms var(--cd-ease) !important;\n}\n\n[data-app-shell-titlebar=\"true\"] button:hover,\n[data-app-shell-titlebar=\"true\"] [role=\"button\"]:hover {\n  background-color: var(--cd-surface-hover) !important;\n  color: var(--cd-ink-1) !important;\n}\n\n[data-app-shell-titlebar=\"true\"] [data-app-shell-main-titlebar=\"true\"] button {\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  color: var(--cd-ink-1) !important;\n}\n\nhtml[data-cd-home-page=\"1\"] [data-app-shell-titlebar=\"true\"],\nhtml[data-cd-settings-page=\"1\"] [data-app-shell-titlebar=\"true\"] {\n  border-bottom-color: transparent !important;\n}\n\n.app-shell-left-panel,\n[data-app-shell-leading-sidebar],\n#app-shell-sidebar,\n[data-sidebar-navigation-root] {\n  --page-font-scale: 1 !important;\n  --height-token-row: 34px !important;\n  background-color: var(--cd-surface-1) !important;\n  background-image: none !important;\n  color: var(--cd-ink-2) !important;\n  font-family: var(--cd-sans) !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n}\n\n.app-shell-left-panel {\n  border-right: 1px solid var(--cd-border-subtle) !important;\n}\n\n.Navigation-bibgtK {\n  overflow-y: auto !important;\n  overflow-x: hidden !important;\n  overscroll-behavior: contain !important;\n}\n\n.Navigation-bibgtK > .header-LjJHnp {\n  margin-bottom: 0 !important;\n}\n\n.Navigation-bibgtK > [data-app-action-sidebar-scroll] {\n  overflow: visible !important;\n  flex: 1 0 auto !important;\n  min-height: auto !important;\n  margin-bottom: 0 !important;\n  padding-bottom: 12px !important;\n}\n\n[data-app-shell-titlebar=\"true\"] button[id^=\"application-menu-trigger-\"] {\n  font-size: 12px !important;\n  line-height: 16px !important;\n  padding: 0 7px !important;\n  height: 24px !important;\n  min-height: 24px !important;\n  color: #707070 !important;\n}\n\n[data-app-shell-titlebar=\"true\"] button[id^=\"application-menu-trigger-\"]:hover {\n  color: var(--cd-ink-1) !important;\n}\n\n[data-sidebar-navigation-root] button[aria-label^=\"Switch mode\"],\n[data-sidebar-navigation-root] .header-LjJHnp button[aria-haspopup=\"menu\"] {\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 500 !important;\n  height: 28px !important;\n  min-height: 28px !important;\n  color: var(--cd-ink-1) !important;\n  border-radius: 7px !important;\n}\n\n.app-shell-left-panel [data-sidebar-nav-list] button:not([data-uniform]):not([data-size=\"3xs\"]),\n.app-shell-left-panel [data-sidebar-nav-list] a {\n  --cd-row-fill: #18191F;\n  --row-bg: var(--cd-row-fill);\n  position: relative !important;\n  background-color: var(--cd-row-fill) !important;\n  border: 0 !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n  min-height: 34px !important;\n  height: 34px !important;\n  padding: 7px 10px !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  letter-spacing: 0 !important;\n  color: #E2E2E2 !important;\n  overflow: hidden !important;\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n  transition: none !important;\n  contain: layout style paint !important;\n}\n\n[data-app-action-sidebar-thread-row],\n[data-sidebar-archive-chatgpt-id],\n[data-app-action-sidebar-project-row] {\n  --cd-row-fill: #18191F;\n  --row-bg: var(--cd-row-fill);\n  position: relative !important;\n  background-color: var(--cd-row-fill) !important;\n  border: 0 !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n  min-height: 34px !important;\n  height: 34px !important;\n  padding: 7px 8px 7px 10px !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  letter-spacing: 0 !important;\n  color: #C8C7C4 !important;\n  overflow: hidden !important;\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n  transition: none !important;\n  contain: layout style paint !important;\n}\n\naside.app-shell-left-panel button:not(.LoadingIndicator-w0ICuC),\naside.app-shell-left-panel a {\n  transition: none !important;\n}\n\n[data-sidebar-archive-key] {\n  margin-bottom: 2px !important;\n}\n\n[data-sidebar-archive-chatgpt-id] [data-sidebar-active-conversation=\"true\"] {\n  background-color: transparent !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n}\n\n[data-app-action-sidebar-scroll] {\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n  padding-bottom: 10px !important;\n}\n\n[data-cd-sb-footer=\"1\"] {\n  background-color: var(--cd-surface-1) !important;\n  border-top: 1px solid var(--cd-border-subtle) !important;\n  padding-top: 4px !important;\n  position: relative !important;\n  z-index: 20 !important;\n}\n\n[data-sidebar-navigation-root] [data-marquee-text],\n[data-sidebar-navigation-root] [data-marquee-text] > span,\n[data-sidebar-navigation-root] [data-marquee-text] > span > span,\n[data-sidebar-navigation-root] [data-marquee-content],\n[data-sidebar-navigation-root] [data-thread-title] {\n  animation: none !important;\n  transform: none !important;\n  margin-inline-start: 0 !important;\n  padding-inline-start: 0 !important;\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n}\n\n[data-sidebar-navigation-root] [data-marquee-text],\n[data-sidebar-navigation-root] [data-marquee-text] > span {\n  display: block !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  overflow: hidden !important;\n  white-space: nowrap !important;\n}\n\n[data-sidebar-navigation-root] [data-marquee-content] {\n  display: inline !important;\n  white-space: nowrap !important;\n}\n\n[data-sidebar-navigation-root] [data-marquee-content] > span:nth-child(n + 2) {\n  display: none !important;\n}\n\n[data-app-action-sidebar-thread-row]::after,\n[data-sidebar-archive-chatgpt-id]::after {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  right: 0;\n  width: 28px;\n  pointer-events: none;\n  background: linear-gradient(to right, transparent 0%, var(--cd-row-fill) 78%, var(--cd-row-fill) 100%);\n  border-radius: 0 8px 8px 0;\n  z-index: 1;\n}\n\n[data-app-action-sidebar-thread-row]:hover::after,\n[data-sidebar-archive-chatgpt-id]:hover::after {\n  width: 66px;\n  background: linear-gradient(to right, transparent 0%, var(--cd-row-fill) 36%, var(--cd-row-fill) 100%);\n}\n\n[data-app-action-sidebar-thread-row] button:not([data-thread-title-trigger]),\n[data-sidebar-archive-chatgpt-id] button:not([data-thread-title-trigger]),\n[data-app-action-sidebar-thread-row] button[aria-label=\"Pin chat\"],\n[data-app-action-sidebar-thread-row] button[aria-label=\"Archive chat\"],\n[data-app-action-sidebar-thread-row] button[aria-label*=\"Pin\" i],\n[data-app-action-sidebar-thread-row] button[aria-label*=\"Archive\" i],\n[data-sidebar-archive-chatgpt-id] button[data-size=\"3xs\"],\n[data-sidebar-archive-chatgpt-id] button[aria-label*=\"Pin\" i],\n[data-sidebar-archive-chatgpt-id] button[aria-label*=\"Archive\" i] {\n  position: relative !important;\n  z-index: 2 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  width: 24px !important;\n  height: 24px !important;\n  min-width: 24px !important;\n  min-height: 24px !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  border-radius: 6px !important;\n  color: var(--cd-ink-3) !important;\n}\n\n[data-app-action-sidebar-project-row] button[data-uniform],\n[data-app-action-sidebar-project-row] button[data-size=\"3xs\"],\n.app-shell-left-panel [data-sidebar-nav-list] .hoverActions-JZ2s9O button[data-uniform],\n.app-shell-left-panel [data-sidebar-nav-list] .hoverActions-JZ2s9O button[data-size=\"3xs\"] {\n  position: relative !important;\n  z-index: 2 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  width: 20px !important;\n  height: 20px !important;\n  min-width: 20px !important;\n  min-height: 20px !important;\n  max-height: 20px !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  border-radius: 6px !important;\n  color: var(--cd-ink-3) !important;\n  flex-shrink: 0 !important;\n}\n\n[data-app-action-sidebar-thread-row] button:not([data-thread-title-trigger]):hover,\n[data-sidebar-archive-chatgpt-id] button:not([data-thread-title-trigger]):hover,\n[data-app-action-sidebar-thread-row] button[aria-label=\"Pin chat\"]:hover,\n[data-app-action-sidebar-thread-row] button[aria-label=\"Archive chat\"]:hover,\n[data-app-action-sidebar-thread-row] button[aria-label*=\"Pin\" i]:hover,\n[data-app-action-sidebar-thread-row] button[aria-label*=\"Archive\" i]:hover,\n[data-sidebar-archive-chatgpt-id] button[data-size=\"3xs\"]:hover,\n[data-sidebar-archive-chatgpt-id] button[aria-label*=\"Pin\" i]:hover,\n[data-sidebar-archive-chatgpt-id] button[aria-label*=\"Archive\" i]:hover,\n[data-app-action-sidebar-project-row] button[data-uniform]:hover,\n[data-app-action-sidebar-project-row] button[data-size=\"3xs\"]:hover,\n.app-shell-left-panel [data-sidebar-nav-list] .hoverActions-JZ2s9O button[data-uniform]:hover,\n.app-shell-left-panel [data-sidebar-nav-list] button[data-uniform][data-size=\"3xs\"]:not([data-thread-title-trigger]):hover {\n  background-color: rgba(255, 255, 255, 0.10) !important;\n  color: #F5F5F5 !important;\n}\n\n[data-app-action-sidebar-thread-row][data-cd-sb-spin=\"1\"],\n[data-sidebar-archive-chatgpt-id][data-cd-sb-spin=\"1\"] {\n  z-index: 5 !important;\n  background-color: var(--cd-row-fill, #18191F) !important;\n  overflow: clip !important;\n  isolation: isolate;\n}\n\n.app-shell-left-panel [data-sidebar-nav-list] button:not([data-uniform]):not([data-size=\"3xs\"]):hover,\n.app-shell-left-panel [data-sidebar-nav-list] a:hover,\n[data-app-action-sidebar-thread-row]:hover,\n[data-sidebar-archive-chatgpt-id]:hover,\n[data-app-action-sidebar-project-row]:hover {\n  --cd-row-fill: #272727;\n  --row-bg: #272727;\n  background-color: #272727 !important;\n  color: #F5F5F5 !important;\n}\n\n.app-shell-left-panel [data-sidebar-nav-list] button:not([data-uniform]):not([data-size=\"3xs\"])[aria-current=\"page\"],\n.app-shell-left-panel [data-sidebar-nav-list] a[aria-current=\"page\"],\n.app-shell-left-panel [data-sidebar-nav-list] button:not([data-uniform]):not([data-size=\"3xs\"])[aria-selected=\"true\"],\n.app-shell-left-panel [data-sidebar-nav-list] a[aria-selected=\"true\"],\n[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-active=\"true\"]:not([data-cd-opt-desel=\"1\"]),\n[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]),\n[data-app-action-sidebar-thread-row][data-cd-opt-sel=\"1\"],\n[data-sidebar-archive-chatgpt-id][aria-current=\"page\"]:not([data-cd-opt-desel=\"1\"]),\n[data-sidebar-archive-chatgpt-id][data-cd-opt-sel=\"1\"] {\n  --cd-row-fill: #2D2D2D;\n  --row-bg: #2D2D2D;\n  background-color: #2D2D2D !important;\n  color: #F5F5F5 !important;\n  font-weight: 400 !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n}\n\n.app-shell-left-panel [data-thread-title-trigger],\n[data-app-action-sidebar-thread-row] {\n  letter-spacing: 0 !important;\n}\n\n[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-active=\"true\"]:not([data-cd-opt-desel=\"1\"]):hover,\n[data-app-action-sidebar-thread-row][data-cd-opt-sel=\"1\"]:hover,\n[data-sidebar-archive-chatgpt-id][aria-current=\"page\"]:not([data-cd-opt-desel=\"1\"]):hover,\n[data-sidebar-archive-chatgpt-id][data-cd-opt-sel=\"1\"]:hover {\n  --cd-row-fill: #272E3B;\n  --row-bg: #272E3B;\n  background-color: #272E3B !important;\n  color: #FFFFFF !important;\n}\n\n[data-app-action-sidebar-thread-row][data-cd-pressing=\"1\"],\n[data-app-action-sidebar-thread-row]:active,\n[data-sidebar-archive-chatgpt-id][data-cd-pressing=\"1\"],\n[data-sidebar-archive-chatgpt-id]:active {\n  --cd-row-fill: #323232;\n  --row-bg: #323232;\n  background-color: #323232 !important;\n  color: #FFFFFF !important;\n}\n\n[data-app-action-sidebar-thread-row] [data-thread-title-trigger],\n[data-app-action-sidebar-thread-row] [data-thread-title],\n[data-app-action-sidebar-thread-row] [data-marquee-text],\n[data-app-action-sidebar-thread-row] [data-marquee-content],\n[data-sidebar-archive-chatgpt-id] [data-thread-title-trigger],\n[data-sidebar-archive-chatgpt-id] [data-thread-title],\n[data-sidebar-archive-chatgpt-id] [data-marquee-text],\n[data-sidebar-archive-chatgpt-id] [data-marquee-content],\n.app-shell-left-panel [data-sidebar-nav-list] button:not([data-uniform]):not([data-size=\"3xs\"]) span,\n.app-shell-left-panel [data-sidebar-nav-list] a span {\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  color: inherit !important;\n}\n\n[data-app-action-sidebar-thread-row][data-unread=\"true\"]::before,\n[data-unread=\"true\"] .bg-accent-solid,\n.app-shell-left-panel .bg-unread,\n[data-app-action-sidebar-thread-row] .bg-unread,\n[data-sidebar-archive-chatgpt-id] .bg-unread {\n  width: 6px !important;\n  height: 6px !important;\n  min-width: 6px !important;\n  min-height: 6px !important;\n  border-radius: 9999px !important;\n  background-color: #4795EE !important;\n  box-shadow: 0 0 0 4px rgba(78, 152, 239, 0.22) !important;\n  margin-right: 4px !important;\n  flex-shrink: 0 !important;\n  position: relative !important;\n  z-index: 3 !important;\n}\n\n[data-app-action-sidebar-section] {\n  margin-top: 14px !important;\n}\n\n[data-app-action-sidebar-section-toggle],\n[data-app-action-sidebar-section-heading] > div > button {\n  min-height: 30px !important;\n  font-size: 12px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  color: #8E8E8E !important;\n  background-color: transparent !important;\n  border-radius: 6px !important;\n  letter-spacing: 0 !important;\n}\n\n[data-app-action-sidebar-section-toggle]:hover {\n  color: var(--cd-ink-1) !important;\n  background-color: transparent !important;\n}\n\n.app-shell-left-panel kbd {\n  font-family: var(--cd-mono) !important;\n  font-size: 11px !important;\n  line-height: 14px !important;\n  color: var(--cd-ink-4) !important;\n}\n\n.app-shell-left-panel button[aria-label=\"Open profile menu\"],\n[data-cd-sb-footer=\"1\"] button[aria-haspopup=\"menu\"] {\n  border-radius: 8px !important;\n  color: var(--cd-ink-2) !important;\n  font-size: 13px !important;\n  font-weight: 400 !important;\n}\n\n.app-shell-left-panel button[aria-label=\"Open profile menu\"]:hover,\n.app-shell-left-panel button[aria-label=\"Usage\"]:hover,\n[data-cd-sb-footer=\"1\"] button[aria-haspopup=\"menu\"]:hover,\n[data-cd-sb-footer=\"1\"] button:not([data-variant=\"outline\"]):hover {\n  background-color: var(--cd-surface-hover) !important;\n  color: var(--cd-ink-1) !important;\n}\n\n.app-shell-left-panel button[data-variant=\"outline\"][data-block] {\n  border-radius: 8px !important;\n  border-color: transparent !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n  color: #8E8E8E !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  min-height: 32px !important;\n  height: 32px !important;\n  justify-content: flex-start !important;\n}\n\n.app-shell-left-panel button[data-variant=\"outline\"][data-block]::before,\n.app-shell-left-panel button[data-variant=\"outline\"][data-block]::after {\n  box-shadow: none !important;\n  border-color: transparent !important;\n  background-color: transparent !important;\n}\n\n.app-shell-left-panel button[data-variant=\"outline\"][data-block]:hover {\n  background-color: var(--cd-surface-hover) !important;\n  color: var(--cd-ink-1) !important;\n}\n\n.app-shell-left-panel button[aria-label=\"Activity view\"][aria-pressed=\"true\"],\n.app-shell-left-panel button[data-color=\"info\"][data-variant=\"soft\"][aria-pressed=\"true\"] {\n  background-color: #2D2D2D !important;\n  color: #F3F3F3 !important;\n  --button-background-color: #2D2D2D !important;\n  --button-background-color-hover: #353535 !important;\n  --button-text-color: #F3F3F3 !important;\n  --button-text-color-hover: #FFFFFF !important;\n}\n\n.app-shell-left-panel button[aria-label=\"Activity view\"][aria-pressed=\"true\"]::before,\n.app-shell-left-panel button[data-color=\"info\"][data-variant=\"soft\"][aria-pressed=\"true\"]::before {\n  background-color: #2D2D2D !important;\n  border-color: rgba(255, 255, 255, 0.08) !important;\n}\n\nhtml[data-cd-win-unfocused=\"1\"] [data-app-shell-titlebar=\"true\"] [data-app-shell-main-titlebar=\"true\"] button {\n  color: var(--cd-ink-3) !important;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n[data-app-shell-main-pane=\"true\"] {\n  --thread-content-max-width: 765px !important;\n  --thread-content-responsive-max-width: 765px !important;\n  --composer-adjacent-max-width: 765px !important;\n  --composer-inline-overhang: 16px !important;\n  position: relative;\n  contain: strict !important;\n}\n\n[data-app-action-timeline-scroll],\n.thread-scroll-container,\n.scrollContainer-fG6qEo {\n  overscroll-behavior: contain !important;\n  overflow-anchor: none !important;\n  scroll-behavior: auto !important;\n  transition: none !important;\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n  contain: style !important;\n}\n\nnav[aria-label=\"User messages\"],\n[data-thread-user-message-navigation-rail-list],\n[data-floating-navigation-rail-list] {\n  opacity: 0.88 !important;\n  transition: none !important;\n  contain: layout style !important;\n}\n\n[data-thread-user-message-navigation-rail-list] button,\n[data-floating-navigation-rail-list] button {\n  content-visibility: auto !important;\n  contain-intrinsic-size: 36px 10px !important;\n  contain: layout style !important;\n}\n\nnav[aria-label=\"User messages\"]:hover,\nnav[aria-label=\"User messages\"]:focus-within,\n[data-thread-user-message-navigation-rail-list]:hover,\n[data-thread-user-message-navigation-rail-list]:focus-within,\n[data-floating-navigation-rail-list]:hover,\n[data-floating-navigation-rail-list]:focus-within {\n  opacity: 1 !important;\n}\n\nnav[aria-label=\"User messages\"] .Marker-yc4AoL,\n[data-thread-user-message-navigation-rail-list] .Marker-yc4AoL,\n[data-floating-navigation-rail-list] .Marker-yc4AoL {\n  display: block !important;\n  width: 4px !important;\n  min-width: 4px !important;\n  max-width: 4px !important;\n  height: 4px !important;\n  min-height: 4px !important;\n  border-radius: 9999px !important;\n  background-color: rgba(255, 255, 255, 0.20) !important;\n  opacity: 1 !important;\n  transform: none !important;\n  transition: none !important;\n}\n\nnav[aria-label=\"User messages\"] .Marker-yc4AoL::before,\nnav[aria-label=\"User messages\"] .Marker-yc4AoL[data-bookmarked]::after,\n[data-thread-user-message-navigation-rail-list] .Marker-yc4AoL::before,\n[data-thread-user-message-navigation-rail-list] .Marker-yc4AoL[data-bookmarked]::after,\n[data-floating-navigation-rail-list] .Marker-yc4AoL::before,\n[data-floating-navigation-rail-list] .Marker-yc4AoL[data-bookmarked]::after {\n  display: none !important;\n  content: none !important;\n  transition: none !important;\n}\n\nnav[aria-label=\"User messages\"] .Marker-yc4AoL[data-bookmarked],\n[data-thread-user-message-navigation-rail-list] .Marker-yc4AoL[data-bookmarked],\n[data-floating-navigation-rail-list] .Marker-yc4AoL[data-bookmarked] {\n  width: 4px !important;\n  height: 11px !important;\n  min-height: 11px !important;\n  border-radius: 9999px !important;\n  background-color: rgba(255, 255, 255, 0.36) !important;\n}\n\nnav[aria-label=\"User messages\"]:hover .Marker-yc4AoL,\n[data-thread-user-message-navigation-rail-list]:hover .Marker-yc4AoL,\n[data-floating-navigation-rail-list]:hover .Marker-yc4AoL {\n  background-color: rgba(255, 255, 255, 0.38) !important;\n}\n\nnav[aria-label=\"User messages\"] button:hover .Marker-yc4AoL,\nnav[aria-label=\"User messages\"] button[aria-current=\"true\"] .Marker-yc4AoL,\nnav[aria-label=\"User messages\"] button[data-active=\"true\"] .Marker-yc4AoL,\nnav[aria-label=\"User messages\"] button[data-scrub-target] .Marker-yc4AoL,\n[data-thread-user-message-navigation-rail-list] button:hover .Marker-yc4AoL,\n[data-thread-user-message-navigation-rail-list] button[aria-current=\"true\"] .Marker-yc4AoL,\n[data-thread-user-message-navigation-rail-list] button[data-active=\"true\"] .Marker-yc4AoL,\n[data-thread-user-message-navigation-rail-list] button[data-scrub-target] .Marker-yc4AoL,\n[data-floating-navigation-rail-list] button:hover .Marker-yc4AoL,\n[data-floating-navigation-rail-list] button[aria-current=\"true\"] .Marker-yc4AoL,\n[data-floating-navigation-rail-list] button[data-active=\"true\"] .Marker-yc4AoL,\n[data-floating-navigation-rail-list] button[data-scrub-target] .Marker-yc4AoL {\n  width: 5px !important;\n  min-width: 5px !important;\n  max-width: 5px !important;\n  height: 5px !important;\n  min-height: 5px !important;\n  background-color: #4795EE !important;\n  opacity: 1 !important;\n}\n\nnav[aria-label=\"User messages\"] button:hover .Marker-yc4AoL[data-bookmarked],\nnav[aria-label=\"User messages\"] button[aria-current=\"true\"] .Marker-yc4AoL[data-bookmarked],\n[data-thread-user-message-navigation-rail-list] button:hover .Marker-yc4AoL[data-bookmarked],\n[data-thread-user-message-navigation-rail-list] button[aria-current=\"true\"] .Marker-yc4AoL[data-bookmarked],\n[data-floating-navigation-rail-list] button:hover .Marker-yc4AoL[data-bookmarked],\n[data-floating-navigation-rail-list] button[aria-current=\"true\"] .Marker-yc4AoL[data-bookmarked] {\n  width: 4px !important;\n  min-width: 4px !important;\n  max-width: 4px !important;\n  height: 12px !important;\n  min-height: 12px !important;\n  background-color: #4795EE !important;\n}\n\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-main-pane=\"true\"]::after {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 14px;\n  height: 24px;\n  pointer-events: none;\n  z-index: 12;\n  background: linear-gradient(to bottom, var(--cd-surface-0) 0%, rgba(14, 15, 19, 0) 100%);\n}\n\nhtml[data-cd-singlebar=\"1\"][data-app-shell-sidebar-closed=\"1\"] [data-app-shell-main-pane=\"true\"]::after,\nhtml[data-cd-singlebar=\"1\"][data-cd-home-page=\"1\"] [data-app-shell-main-pane=\"true\"]::after,\nhtml[data-cd-singlebar=\"1\"][data-cd-settings-page=\"1\"] [data-app-shell-main-pane=\"true\"]::after,\nhtml[data-cd-singlebar=\"1\"] [data-app-shell-frame][data-app-shell-trailing-sidebar-visible=\"true\"] [data-app-shell-main-pane=\"true\"]::after {\n  display: none !important;\n}\n\n[data-virtualized-turn] {\n  contain: style;\n}\n\n[data-virtualized-turn-content],\n[data-content-search-turn-key] {\n  contain: layout style !important;\n  content-visibility: visible !important;\n}\n\n.region-l0nj51,\n[data-turn-activity-window] {\n  transition: none !important;\n}\n\n[data-virtualized-turn][style*=\"translateY(0px)\"] {\n  transform: none !important;\n  transition: none !important;\n}\n\n[data-virtualized-turn]:not(:last-child) .animate-spin,\n[data-virtualized-turn]:not(:last-child) .animate-pulse,\n[data-virtualized-turn]:not(:last-child) .animate-ping,\n[data-virtualized-turn]:not(:last-child) .animate-bounce,\n[data-virtualized-turn]:not(:last-child) .cd-shimmer-text,\n[data-virtualized-turn]:not(:last-child) [data-shimmer-visibility-root],\n[data-virtualized-turn]:not(:last-child) .LoadingIndicator-w0ICuC::before,\n[data-virtualized-turn]:not(:last-child) .cd-wm-strip {\n  animation-play-state: paused !important;\n  will-change: auto !important;\n}\n\n[data-turn-transcript],\n.MarkdownRoot-rZKhxa {\n  font-family: var(--cd-sans) !important;\n  font-size: 15px !important;\n  line-height: 25px !important;\n  letter-spacing: 0 !important;\n  font-variation-settings: normal !important;\n  color: var(--cd-ink-2) !important;\n  contain: style;\n}\n\n[data-turn-transcript] {\n  width: 100%;\n  max-width: var(--cd-reading-w, 733px) !important;\n  margin-inline: auto;\n  box-sizing: border-box;\n}\n\nhtml[data-cd-odd-w=\"1\"] [data-turn-transcript] {\n  padding-left: 1px !important;\n}\n\n[data-turn-transcript] [data-markdown-text-style=\"assistant-message\"],\n[data-turn-transcript] [data-local-conversation-final-assistant],\n[data-turn-transcript] [data-turn-response=\"answer\"],\n[data-turn-transcript] [data-search-markdown=\"true\"] {\n  font-family: var(--cd-sans) !important;\n  font-size: 15px !important;\n  line-height: 25px !important;\n  letter-spacing: 0 !important;\n  font-variation-settings: normal !important;\n  color: var(--cd-ink-2) !important;\n}\n\n[data-turn-transcript] p,\n[data-turn-transcript] li,\n[data-turn-transcript] td,\n[data-turn-transcript] th,\n[data-turn-transcript] blockquote,\n.MarkdownRoot-rZKhxa p,\n.MarkdownRoot-rZKhxa li,\n.MarkdownRoot-rZKhxa td,\n.MarkdownRoot-rZKhxa th,\n.MarkdownRoot-rZKhxa blockquote {\n  font-family: var(--cd-sans) !important;\n  font-size: 15px !important;\n  line-height: 25px !important;\n  letter-spacing: 0 !important;\n  font-synthesis: weight style !important;\n  font-variation-settings: normal !important;\n  font-weight: 400 !important;\n  color: var(--cd-ink-2) !important;\n}\n\n[data-turn-transcript] > :first-child,\n.MarkdownRoot-rZKhxa > :first-child {\n  margin-top: 0 !important;\n}\n\n[data-turn-transcript] > :last-child,\n.MarkdownRoot-rZKhxa > :last-child {\n  margin-bottom: 0 !important;\n}\n\n[data-turn-transcript] p + p,\n[data-turn-transcript] p + ul,\n[data-turn-transcript] p + ol,\n[data-turn-transcript] p + pre,\n[data-turn-transcript] p + blockquote,\n[data-turn-transcript] ul + p,\n[data-turn-transcript] ol + p,\n[data-turn-transcript] pre + p,\n[data-turn-transcript] blockquote + p,\n[data-turn-transcript] [data-markdown-table] + p,\n[data-turn-transcript] p + [data-markdown-table],\n.MarkdownRoot-rZKhxa p + p,\n.MarkdownRoot-rZKhxa p + ul,\n.MarkdownRoot-rZKhxa p + ol,\n.MarkdownRoot-rZKhxa p + pre,\n.MarkdownRoot-rZKhxa p + blockquote,\n.MarkdownRoot-rZKhxa ul + p,\n.MarkdownRoot-rZKhxa ol + p,\n.MarkdownRoot-rZKhxa pre + p,\n.MarkdownRoot-rZKhxa blockquote + p,\n.MarkdownRoot-rZKhxa .TableContainer-UfIOz_ + p,\n.MarkdownRoot-rZKhxa p + .TableContainer-UfIOz_ {\n  margin-top: 16px !important;\n}\n\n[data-turn-transcript] ul,\n[data-turn-transcript] ol,\n.MarkdownRoot-rZKhxa ul,\n.MarkdownRoot-rZKhxa ol {\n  padding-left: 24px !important;\n  padding-inline-start: 24px !important;\n}\n\n[data-turn-transcript] ul ul,\n[data-turn-transcript] ul ol,\n[data-turn-transcript] ol ul,\n[data-turn-transcript] ol ol,\n.MarkdownRoot-rZKhxa ul ul,\n.MarkdownRoot-rZKhxa ul ol,\n.MarkdownRoot-rZKhxa ol ul,\n.MarkdownRoot-rZKhxa ol ol {\n  padding-left: 20px !important;\n  padding-inline-start: 20px !important;\n  margin-top: 5px !important;\n}\n\n[data-turn-transcript] li + li,\n.MarkdownRoot-rZKhxa li + li {\n  margin-top: 8px !important;\n}\n\n[data-turn-transcript] li::marker,\n.MarkdownRoot-rZKhxa li::marker {\n  color: #8E8E8E !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\n[data-turn-transcript] li ul > li::marker,\n[data-turn-transcript] li ol > li::marker,\n.MarkdownRoot-rZKhxa li ul > li::marker,\n.MarkdownRoot-rZKhxa li ol > li::marker {\n  color: #6E6E6E !important;\n}\n\n[data-turn-transcript] ul.contains-task-list,\n.MarkdownRoot-rZKhxa ul.contains-task-list {\n  list-style: none !important;\n  padding-left: 0 !important;\n}\n\n[data-turn-transcript] li.task-list-item,\n.MarkdownRoot-rZKhxa li.task-list-item {\n  display: flex !important;\n  align-items: flex-start !important;\n  gap: 8px !important;\n}\n\n[data-turn-transcript] h1,\n[data-turn-transcript] h2,\n[data-turn-transcript] h3,\n[data-turn-transcript] h4,\n.MarkdownRoot-rZKhxa h1,\n.MarkdownRoot-rZKhxa h2,\n.MarkdownRoot-rZKhxa h3,\n.MarkdownRoot-rZKhxa h4 {\n  font-family: var(--cd-sans) !important;\n  font-weight: 600 !important;\n  color: #FFFFFF !important;\n  letter-spacing: 0 !important;\n}\n\n[data-turn-transcript] h1,\n.MarkdownRoot-rZKhxa h1 {\n  font-size: 20px !important;\n  line-height: 28px !important;\n  margin: 28px 0 12px !important;\n}\n\n[data-turn-transcript] h2,\n.MarkdownRoot-rZKhxa h2 {\n  font-size: 18px !important;\n  line-height: 26px !important;\n  margin: 24px 0 10px !important;\n}\n\n[data-turn-transcript] h3,\n.MarkdownRoot-rZKhxa h3 {\n  font-size: 16px !important;\n  line-height: 24px !important;\n  margin: 20px 0 8px !important;\n}\n\n[data-turn-transcript] h4,\n.MarkdownRoot-rZKhxa h4 {\n  font-size: 15px !important;\n  line-height: 22px !important;\n  margin: 16px 0 6px !important;\n}\n\n[data-turn-transcript] h1 + p,\n[data-turn-transcript] h2 + p,\n[data-turn-transcript] h3 + p,\n[data-turn-transcript] h4 + p,\n[data-turn-transcript] h1 + ul,\n[data-turn-transcript] h2 + ul,\n[data-turn-transcript] h3 + ul,\n[data-turn-transcript] h4 + ul,\n[data-turn-transcript] h1 + ol,\n[data-turn-transcript] h2 + ol,\n[data-turn-transcript] h3 + ol,\n[data-turn-transcript] h4 + ol,\n.MarkdownRoot-rZKhxa h1 + p,\n.MarkdownRoot-rZKhxa h2 + p,\n.MarkdownRoot-rZKhxa h3 + p,\n.MarkdownRoot-rZKhxa h4 + p,\n.MarkdownRoot-rZKhxa h1 + ul,\n.MarkdownRoot-rZKhxa h2 + ul,\n.MarkdownRoot-rZKhxa h3 + ul,\n.MarkdownRoot-rZKhxa h4 + ul,\n.MarkdownRoot-rZKhxa h1 + ol,\n.MarkdownRoot-rZKhxa h2 + ol,\n.MarkdownRoot-rZKhxa h3 + ol,\n.MarkdownRoot-rZKhxa h4 + ol {\n  margin-top: 0 !important;\n}\n\n[data-turn-transcript] strong,\n[data-turn-transcript] b,\n.MarkdownRoot-rZKhxa strong,\n.MarkdownRoot-rZKhxa b {\n  font-weight: 600 !important;\n  color: #FFFFFF !important;\n}\n\n[data-turn-transcript] em,\n[data-turn-transcript] i:not([class]),\n.MarkdownRoot-rZKhxa em,\n.MarkdownRoot-rZKhxa i:not([class]) {\n  font-style: normal !important;\n  color: var(--cd-ink-italic) !important;\n}\n\n[data-turn-transcript] del,\n[data-turn-transcript] s {\n  color: var(--cd-ink-3) !important;\n  text-decoration-color: rgba(156, 156, 156, 0.6) !important;\n}\n\n[data-turn-transcript] mark {\n  background-color: rgba(217, 165, 67, 0.22) !important;\n  color: #F5F5F5 !important;\n  padding: 0 3px !important;\n  border-radius: 3px !important;\n}\n\n[data-turn-transcript] hr {\n  border: 0 !important;\n  border-top: 1px solid rgba(255, 255, 255, 0.10) !important;\n  margin: 20px 0 !important;\n}\n\n[data-turn-transcript] kbd {\n  display: inline-block !important;\n  font-family: var(--cd-mono) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  padding: 1px 5px !important;\n  border-radius: 5px !important;\n  background-color: #212534 !important;\n  border: 1px solid #3A3A3A !important;\n  border-bottom-width: 2px !important;\n  color: #E5E5E5 !important;\n  vertical-align: baseline !important;\n}\n\n[data-turn-transcript] a[href] {\n  color: var(--cd-link) !important;\n  text-decoration: underline !important;\n  text-decoration-color: rgba(116, 171, 226, 0.40) !important;\n  text-underline-offset: 3px !important;\n}\n\n[data-turn-transcript] a[href]:hover {\n  color: var(--cd-link-hover) !important;\n  text-decoration-color: var(--cd-link-hover) !important;\n}\n\n[data-turn-transcript] a[href^=\"file:\"] {\n  display: inline-flex !important;\n  align-items: center !important;\n  padding: 0 5px !important;\n  border-radius: 5px !important;\n  background-color: #212534 !important;\n  color: var(--cd-link) !important;\n  font-family: var(--cd-mono) !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  text-decoration: none !important;\n}\n\n[data-turn-transcript] a[href^=\"file:\"]:hover {\n  background-color: #2E2E2E !important;\n  color: var(--cd-link-hover) !important;\n}\n\n[data-turn-transcript] blockquote {\n  margin: 14px 0 !important;\n  padding: 2px 0 2px 14px !important;\n  border-radius: 0 !important;\n  border: 0 !important;\n  border-inline-start: 3px solid var(--cd-border-quote) !important;\n  background-color: transparent !important;\n  color: var(--cd-ink-2) !important;\n}\n\n[data-turn-transcript] blockquote p,\n[data-turn-transcript] blockquote li {\n  color: var(--cd-ink-2) !important;\n}\n\n[data-turn-transcript] blockquote ul,\n[data-turn-transcript] blockquote ol {\n  padding-left: 20px !important;\n  margin: 6px 0 !important;\n}\n\n[data-turn-transcript] blockquote > :first-child {\n  margin-top: 0 !important;\n}\n\n[data-turn-transcript] blockquote > :last-child {\n  margin-bottom: 0 !important;\n}\n\n[data-turn-transcript] blockquote h3,\n[data-turn-transcript] blockquote h4 {\n  color: var(--cd-ink-1) !important;\n  margin-top: 4px !important;\n}\n\n[data-turn-transcript] .markdown-alert {\n  margin: 14px 0 !important;\n  padding: 10px 14px !important;\n  border-radius: 8px !important;\n  border: 0 !important;\n  border-inline-start: 3px solid var(--cd-border-strong) !important;\n  background-color: #202020 !important;\n}\n\n[data-turn-transcript] .markdown-alert-title {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 600 !important;\n  margin-bottom: 4px !important;\n}\n\n[data-turn-transcript] .markdown-alert-note {\n  background-color: rgba(88, 166, 255, 0.08) !important;\n  border-inline-start-color: #58A6FF !important;\n}\n[data-turn-transcript] .markdown-alert-note .markdown-alert-title { color: #79B8FF !important; }\n\n[data-turn-transcript] .markdown-alert-tip {\n  background-color: rgba(98, 153, 135, 0.10) !important;\n  border-inline-start-color: #629987 !important;\n}\n[data-turn-transcript] .markdown-alert-tip .markdown-alert-title { color: #7FC2AC !important; }\n\n[data-turn-transcript] .markdown-alert-important {\n  background-color: rgba(198, 120, 221, 0.09) !important;\n  border-inline-start-color: #C678DD !important;\n}\n[data-turn-transcript] .markdown-alert-important .markdown-alert-title { color: #D79AE8 !important; }\n\n[data-turn-transcript] .markdown-alert-warning {\n  background-color: rgba(210, 142, 5, 0.10) !important;\n  border-inline-start-color: #D28E05 !important;\n}\n[data-turn-transcript] .markdown-alert-warning .markdown-alert-title { color: #E5AC3B !important; }\n\n[data-turn-transcript] .markdown-alert-caution {\n  background-color: rgba(220, 60, 61, 0.10) !important;\n  border-inline-start-color: #DC3C3D !important;\n}\n[data-turn-transcript] .markdown-alert-caution .markdown-alert-title { color: #F17778 !important; }\n\n[data-turn-transcript] details {\n  margin: 12px 0 !important;\n  padding: 8px 12px !important;\n  border-radius: 10px !important;\n  background-color: #202020 !important;\n  border: 1px solid var(--cd-border-subtle) !important;\n}\n\n[data-turn-transcript] summary {\n  display: list-item !important;\n  cursor: pointer !important;\n  font-weight: 500 !important;\n  color: var(--cd-ink-1) !important;\n  padding: 2px 0 !important;\n}\n\n[data-turn-transcript] details[open] > summary {\n  padding-bottom: 8px !important;\n  margin-bottom: 8px !important;\n  border-bottom: 1px solid var(--cd-border-subtle) !important;\n}\n\n[data-turn-transcript] dt {\n  font-weight: 600 !important;\n  color: var(--cd-ink-1) !important;\n  margin-top: 10px !important;\n}\n\n[data-turn-transcript] dd {\n  margin-left: 16px !important;\n  color: var(--cd-ink-2) !important;\n}\n\n[data-turn-transcript] .footnotes {\n  margin-top: 18px !important;\n  padding-top: 12px !important;\n  border-top: 1px solid var(--cd-border-subtle) !important;\n  font-size: 13px !important;\n  color: var(--cd-ink-3) !important;\n}\n\n[data-turn-transcript] input[type=\"checkbox\"] {\n  accent-color: var(--cd-accent) !important;\n  vertical-align: middle !important;\n}\n\n[data-turn-transcript] .katex-display {\n  overflow-x: auto !important;\n  overflow-y: hidden !important;\n  padding: 6px 0 !important;\n  color: var(--cd-ink-1) !important;\n}\n\n[data-turn-transcript] img {\n  border-radius: 10px !important;\n  outline: 1px solid rgba(255, 255, 255, 0.08) !important;\n  outline-offset: -1px !important;\n}\n\n[data-turn-transcript] :not(pre) > code,\n[data-turn-transcript] .InlineCode-Cddi3Y,\n.MarkdownRoot-rZKhxa :not(pre) > code,\n.MarkdownRoot-rZKhxa .InlineCode-Cddi3Y {\n  font-family: var(--cd-mono) !important;\n  font-size: 13px !important;\n  line-height: 1 !important;\n  font-weight: 400 !important;\n  padding: 1px 4px !important;\n  margin: 0 !important;\n  border-radius: 4px !important;\n  background-color: var(--cd-surface-code-inline) !important;\n  color: var(--cd-ink-1) !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  -webkit-box-decoration-break: clone !important;\n  box-decoration-break: clone !important;\n}\n\n[data-user-message-bubble=\"true\"] :not(pre) > code,\n[data-user-message-bubble=\"true\"] .InlineCode-Cddi3Y {\n  background-color: #343434 !important;\n  color: #F5F5F5 !important;\n}\n\n[data-turn-transcript] blockquote :not(pre) > code,\n[data-turn-transcript] blockquote .InlineCode-Cddi3Y {\n  background-color: #262A34 !important;\n  color: #ECECEC !important;\n}\n\n[data-turn-transcript] td > code,\n[data-turn-transcript] th > code,\n[data-turn-transcript] td .InlineCode-Cddi3Y,\n[data-turn-transcript] th .InlineCode-Cddi3Y {\n  background-color: transparent !important;\n  color: inherit !important;\n  padding: 0 !important;\n  border-radius: 0 !important;\n  font-size: 13px !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\n[data-turn-transcript] pre,\n.Root-iW7ipz,\n.CodeBlock-zu1QM3,\n.CodeSurface-UAMd1A {\n  font-family: var(--cd-mono) !important;\n  font-size: 13px !important;\n  line-height: 19px !important;\n  background-color: var(--cd-surface-code) !important;\n  border: 1px solid var(--cd-border-default) !important;\n  border-radius: 10px !important;\n  box-shadow: none !important;\n  contain: layout style paint !important;\n}\n\n.CodeBlock-zu1QM3,\n.CodeSurface-UAMd1A {\n  margin: 14px 0 !important;\n  overflow: hidden !important;\n}\n\n.CodeBlock-zu1QM3 pre,\n.CodeSurface-UAMd1A pre {\n  margin: 0 !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  padding: 12px 14px !important;\n  background-color: var(--cd-surface-code) !important;\n}\n\n.CodeBlock-zu1QM3 > header,\n.CodeBlock-zu1QM3 > .border-b,\n.CodeSurface-UAMd1A > header {\n  min-height: 30px !important;\n  padding: 0 12px !important;\n  background-color: #1E1E1E !important;\n  border-bottom: 1px solid #262A34 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  color: var(--cd-ink-3) !important;\n}\n\n.CodeBlock-zu1QM3 button,\n.CodeSurface-UAMd1A button {\n  border-radius: 6px !important;\n  color: var(--cd-ink-3) !important;\n  transition: none !important;\n}\n\n.CodeBlock-zu1QM3 button:hover,\n.CodeSurface-UAMd1A button:hover {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  color: var(--cd-ink-1) !important;\n}\n\n[data-turn-transcript] pre code,\n.CodeBlock-zu1QM3 code,\n.CodeSurface-UAMd1A code {\n  font-family: var(--cd-mono) !important;\n  font-size: 13px !important;\n  line-height: 19px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  background-color: transparent !important;\n  color: #D7DAE0 !important;\n}\n\n[data-turn-transcript] .hljs-comment,\n[data-turn-transcript] .hljs-quote { color: var(--syntax-comment) !important; }\n[data-turn-transcript] .hljs-doctag,\n[data-turn-transcript] .hljs-formula,\n[data-turn-transcript] .hljs-keyword { color: var(--syntax-keyword) !important; }\n[data-turn-transcript] .hljs-deletion { color: var(--syntax-del) !important; }\n[data-turn-transcript] .hljs-name,\n[data-turn-transcript] .hljs-section,\n[data-turn-transcript] .hljs-selector-tag,\n[data-turn-transcript] .hljs-subst { color: var(--syntax-tag) !important; }\n[data-turn-transcript] .hljs-literal,\n[data-turn-transcript] .hljs-operator { color: var(--syntax-operator) !important; }\n[data-turn-transcript] .hljs-addition { color: var(--syntax-add) !important; }\n[data-turn-transcript] .hljs-attribute,\n[data-turn-transcript] .hljs-string,\n[data-turn-transcript] .hljs-regexp { color: var(--syntax-string) !important; }\n[data-turn-transcript] .hljs-selector-class,\n[data-turn-transcript] .hljs-selector-pseudo,\n[data-turn-transcript] .hljs-template-variable,\n[data-turn-transcript] .hljs-variable { color: var(--syntax-variable) !important; }\n[data-turn-transcript] .hljs-number,\n[data-turn-transcript] .hljs-attr { color: var(--syntax-number) !important; }\n[data-turn-transcript] .hljs-type { color: var(--syntax-type) !important; }\n[data-turn-transcript] .hljs-bullet,\n[data-turn-transcript] .hljs-link,\n[data-turn-transcript] .hljs-meta,\n[data-turn-transcript] .hljs-selector-id,\n[data-turn-transcript] .hljs-symbol,\n[data-turn-transcript] .hljs-title { color: var(--syntax-function) !important; }\n[data-turn-transcript] .hljs-built_in,\n[data-turn-transcript] .hljs-class,\n[data-turn-transcript] .hljs-title.class_ { color: var(--syntax-class) !important; }\n\n[data-turn-transcript] [data-markdown-table=\"true\"],\n.TableContainer-UfIOz_ {\n  margin: 14px 0 !important;\n  contain: layout style;\n}\n\n[data-turn-transcript] [data-markdown-table=\"true\"] table,\n.Table-LqdUhs {\n  border-collapse: collapse !important;\n  width: 100% !important;\n  font-size: 14px !important;\n  line-height: 22px !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\n[data-turn-transcript] [data-markdown-table=\"true\"] th,\n.TableHeaderCell-esYSpn,\n.MarkdownRoot-rZKhxa th {\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 600 !important;\n  color: #FFFFFF !important;\n  background-color: transparent !important;\n  border-bottom: 1px solid #343844 !important;\n  padding: 8px 16px 8px 0 !important;\n  text-align: left !important;\n  vertical-align: bottom !important;\n}\n\n[data-turn-transcript] [data-markdown-table=\"true\"] th kbd {\n  background-color: transparent !important;\n  border-color: var(--cd-border-default) !important;\n}\n\n[data-turn-transcript] [data-markdown-table=\"true\"] td,\n.TableCell-WcsygL,\n.MarkdownRoot-rZKhxa td {\n  font-size: 14px !important;\n  line-height: 22px !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;\n  padding: 8px 16px 8px 0 !important;\n  vertical-align: top !important;\n  color: var(--cd-ink-1) !important;\n}\n\n.TableContainer-UfIOz_ button {\n  border-radius: 7px !important;\n  color: var(--cd-ink-3) !important;\n}\n\n.TableContainer-UfIOz_ button:hover {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  color: var(--cd-ink-1) !important;\n}\n\n.TableContainer-UfIOz_ .rounded-full.bg-surface {\n  background-color: #242424 !important;\n  border: 1px solid rgba(255, 255, 255, 0.07) !important;\n  border-radius: 8px !important;\n  padding: 2px !important;\n  box-shadow: none !important;\n}\n\n[data-app-shell-main-pane=\"true\"] .max-w-120 > .overflow-hidden,\n[data-app-shell-main-pane=\"true\"] .max-w-120 > a,\n[data-app-shell-main-pane=\"true\"] .max-w-120 > button,\n[data-app-shell-main-pane=\"true\"] .max-w-120 > div > button,\n[data-app-shell-main-pane=\"true\"] .max-w-120 > div > a {\n  background-color: #202020 !important;\n  border: 1px solid rgba(255, 255, 255, 0.075) !important;\n  border-radius: 12px !important;\n  box-shadow: none !important;\n}\n\n[data-app-shell-main-pane=\"true\"] .max-w-120 > .overflow-hidden:hover,\n[data-app-shell-main-pane=\"true\"] .max-w-120 > a:hover,\n[data-app-shell-main-pane=\"true\"] .max-w-120 > button:hover,\n[data-app-shell-main-pane=\"true\"] .max-w-120 > div > button:hover,\n[data-app-shell-main-pane=\"true\"] .max-w-120 > div > a:hover {\n  background-color: #262626 !important;\n}\n\n[data-turn-transcript] [data-markdown-table=\"true\"] tbody tr:last-child td,\n.Table-LqdUhs tbody tr:last-child td {\n  border-bottom: 0 !important;\n}\n\n[data-user-message-bubble=\"true\"] {\n  background-color: var(--cd-surface-bubble) !important;\n  border: 0 !important;\n  border-radius: 12px !important;\n  box-shadow: none !important;\n  color: #F3F3F3 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 15px !important;\n  line-height: 22px !important;\n  font-weight: 400 !important;\n  letter-spacing: 0 !important;\n  padding: 10px 15px !important;\n  contain: style;\n}\n\n[data-user-message-bubble=\"true\"] p + p {\n  margin-top: 8px !important;\n}\n\n[data-user-message-bubble=\"true\"][data-cd-um-folded=\"1\"] [data-cd-um-body=\"1\"] {\n  max-height: 200px !important;\n  overflow: hidden !important;\n  position: relative !important;\n}\n\n[data-user-message-bubble=\"true\"][data-cd-um-folded=\"1\"] [data-cd-um-body=\"1\"]::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 52px;\n  pointer-events: none;\n  background: linear-gradient(to bottom, rgba(37, 37, 37, 0) 0%, #212534 100%);\n}\n\n.cd-um-fold-btn {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 5px !important;\n  margin-top: 8px !important;\n  padding: 2px 8px !important;\n  height: 24px !important;\n  border: 0 !important;\n  border-radius: 6px !important;\n  background-color: transparent !important;\n  color: var(--cd-ink-3) !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  cursor: pointer !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\n.cd-um-fold-btn:hover {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  color: var(--cd-ink-1) !important;\n}\n\n.cd-txt-doc-card {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 10px !important;\n  width: 100% !important;\n  min-width: 280px !important;\n  background-color: #202020 !important;\n  border: 1px solid rgba(255, 255, 255, 0.085) !important;\n  border-radius: 12px !important;\n  padding: 12px 14px !important;\n  box-sizing: border-box !important;\n  contain: layout style;\n}\n\n.cd-txt-doc-head {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  min-width: 0 !important;\n}\n\n.cd-txt-doc-ic {\n  width: 36px !important;\n  height: 36px !important;\n  flex-shrink: 0 !important;\n  border-radius: 9px !important;\n  background-color: rgba(78, 152, 239, 0.14) !important;\n  color: #E28E70 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n}\n\n.cd-txt-doc-meta {\n  min-width: 0 !important;\n  flex: 1 1 auto !important;\n}\n\n.cd-txt-doc-name {\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 600 !important;\n  color: var(--cd-ink-1) !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n}\n\n.cd-txt-doc-sub {\n  font-size: 12px !important;\n  line-height: 16px !important;\n  color: var(--cd-ink-3) !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\n.cd-txt-doc-prev {\n  font-family: var(--cd-mono) !important;\n  font-size: 12px !important;\n  line-height: 18px !important;\n  color: var(--cd-ink-3) !important;\n  display: -webkit-box !important;\n  -webkit-box-orient: vertical !important;\n  -webkit-line-clamp: 2 !important;\n  overflow: hidden !important;\n  white-space: pre-wrap !important;\n  word-break: break-word !important;\n  background-color: #1A1A1A !important;\n  border-radius: 8px !important;\n  padding: 8px 10px !important;\n}\n\n.cd-txt-doc-card[data-expanded=\"1\"] .cd-txt-doc-prev {\n  display: block !important;\n  -webkit-line-clamp: unset !important;\n  max-height: 360px !important;\n  overflow: auto !important;\n  color: var(--cd-ink-1) !important;\n}\n\n.cd-txt-doc-acts {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n}\n\n.cd-txt-doc-btn {\n  height: 26px !important;\n  padding: 0 10px !important;\n  border-radius: 7px !important;\n  border: 1px solid rgba(255, 255, 255, 0.10) !important;\n  background-color: #262A34 !important;\n  color: var(--cd-ink-2) !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  cursor: pointer !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\n.cd-txt-doc-btn:hover {\n  background-color: #363636 !important;\n  color: #FFFFFF !important;\n}\n\n.cd-txt-doc-btn[data-cd-copied=\"1\"] {\n  background-color: rgba(98, 153, 135, 0.18) !important;\n  border-color: rgba(98, 153, 135, 0.42) !important;\n  color: #7FC2AC !important;\n}\n\n[data-diff-line=\"add\"],\n[data-diff-addition=\"true\"],\n.diff-add {\n  color: var(--cd-diff-add) !important;\n}\n\n[data-diff-line=\"del\"],\n[data-diff-deletion=\"true\"],\n.diff-del {\n  color: var(--cd-diff-del) !important;\n}\n\n[data-diff-line=\"mod\"],\n.diff-mod {\n  color: var(--cd-diff-mod) !important;\n}\n\n[data-turn-disclosure-button] {\n  border-radius: 7px !important;\n  color: var(--cd-ink-3) !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n}\n\n[data-turn-disclosure-button]:hover {\n  color: var(--cd-ink-1) !important;\n  background-color: rgba(255, 255, 255, 0.05) !important;\n}\n\n[data-cd-exp-rail=\"1\"] {\n  border-left: 1px solid #272E3B !important;\n  margin-left: 7px !important;\n  padding-left: 14px !important;\n}\n\n[data-summary-panel-variant=\"summary\"] {\n  background-color: var(--cd-surface-0) !important;\n  border-left: 1px solid var(--cd-border-subtle) !important;\n  box-shadow: none !important;\n}\n\n[data-summary-panel-variant=\"summary\"] section,\n[data-summary-panel-variant=\"summary\"] article,\n[data-turn-transcript] [data-plan-card],\n[data-turn-transcript] [data-task-card],\n[data-plan-selection-surface],\n[data-turn-transcript] .rounded-xl.border,\n[data-turn-transcript] .rounded-2xl.border,\n.feedCard-Ap_y6q,\n.cd-step-plan-card {\n  background-color: var(--cd-surface-card) !important;\n  border: 1px solid rgba(255, 255, 255, 0.065) !important;\n  border-radius: 12px !important;\n  box-shadow: none !important;\n}\n\n[data-above-composer-progress-content][data-cd-plan-replaced=\"1\"] {\n  display: none !important;\n}\n\n[data-above-composer-progress-content] .text-chart-blue {\n  color: #4795EE !important;\n}\n\n[data-above-composer-progress-content] .bg-chart-blue {\n  background-color: #4795EE !important;\n}\n\n.cd-step-plan-card {\n  width: 100% !important;\n  max-width: var(--cd-compose-w, 765px) !important;\n  margin-inline: auto !important;\n  box-sizing: border-box !important;\n}\n\n[data-thread-scroll-footer] .cd-step-plan-card {\n  width: calc(100% + 32px) !important;\n  max-width: calc(100% + 32px) !important;\n  margin-inline: -16px !important;\n}\n\n[data-app-shell-frame][data-app-shell-trailing-sidebar-visible=\"true\"] [data-thread-scroll-footer] .cd-step-plan-card {\n  width: 100% !important;\n  max-width: 100% !important;\n  margin-inline: 0 !important;\n}\n\n@media (max-width: 1180px) {\n  [data-thread-scroll-footer] .cd-step-plan-card {\n    width: 100% !important;\n    max-width: 100% !important;\n    margin-inline: 0 !important;\n  }\n}\n\n.cd-step-plan-card,\n[data-turn-transcript] [data-plan-card],\n[data-turn-transcript] [data-task-card] {\n  padding: 12px 14px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 2px !important;\n}\n\n.cd-step-plan-row {\n  display: flex !important;\n  align-items: flex-start !important;\n  gap: 10px !important;\n  padding: 3px 6px !important;\n  margin: 0 -6px !important;\n  border-radius: 6px !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  color: #EDEDED !important;\n  transition: background-color 60ms var(--cd-ease) !important;\n}\n\n.cd-step-plan-row:hover {\n  background-color: rgba(255, 255, 255, 0.05) !important;\n}\n\n.cd-step-plan-row[data-step-status=\"completed\"] .cd-step-label {\n  color: rgba(255, 255, 255, 0.52) !important;\n  text-decoration: line-through !important;\n  text-decoration-color: rgba(255, 255, 255, 0.32) !important;\n}\n\n.cd-step-plan-row[data-step-status=\"completed\"]:hover .cd-step-label {\n  color: rgba(255, 255, 255, 0.74) !important;\n  text-decoration: none !important;\n}\n\n.cd-step-plan-row[data-step-status=\"pending\"] .cd-step-label {\n  color: rgba(255, 255, 255, 0.57) !important;\n}\n\n.cd-step-plan-row[data-step-status=\"pending\"] {\n  cursor: pointer !important;\n}\n\n.cd-step-plan-row .cd-step-label {\n  flex: 1 1 auto !important;\n  min-width: 0 !important;\n}\n\n.cd-step-insert-pill {\n  flex: 0 0 auto !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  height: 20px !important;\n  padding: 0 7px !important;\n  border-radius: 9999px !important;\n  border: 0 !important;\n  background-color: rgba(255, 255, 255, 0.14) !important;\n  color: #EDEDED !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 11px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  opacity: 0 !important;\n  pointer-events: none !important;\n  white-space: nowrap !important;\n}\n\n.cd-step-plan-row[data-step-status=\"pending\"]:hover .cd-step-insert-pill {\n  opacity: 1 !important;\n}\n\n.cd-step-ic {\n  position: relative !important;\n  width: 16px !important;\n  height: 16px !important;\n  flex: 0 0 16px !important;\n  margin-top: 2px !important;\n  display: inline-block !important;\n}\n\n.cd-step-ic-done {\n  background-color: rgba(255, 255, 255, 0.38) !important;\n  -webkit-mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cdefs%3E%3Cmask id='m'%3E%3Crect width='16' height='16' fill='white'/%3E%3Cpath d='M5.1 8.15L7.05 10.05L10.95 6.05' fill='none' stroke='black' stroke-width='1.65' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/mask%3E%3C/defs%3E%3Ccircle cx='8' cy='8' r='6.2' fill='black' mask='url(%23m)'/%3E%3C/svg%3E\") center / contain no-repeat !important;\n  mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cdefs%3E%3Cmask id='m'%3E%3Crect width='16' height='16' fill='white'/%3E%3Cpath d='M5.1 8.15L7.05 10.05L10.95 6.05' fill='none' stroke='black' stroke-width='1.65' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/mask%3E%3C/defs%3E%3Ccircle cx='8' cy='8' r='6.2' fill='black' mask='url(%23m)'/%3E%3C/svg%3E\") center / contain no-repeat !important;\n}\n\n.cd-step-ic-pending {\n  background-color: rgba(255, 255, 255, 0.38) !important;\n  -webkit-mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Ccircle cx='8' cy='8' r='5.86' fill='none' stroke='black' stroke-width='1.3' stroke-dasharray='1.6 2.25' stroke-linecap='round'/%3E%3C/svg%3E\") center / contain no-repeat !important;\n  mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Ccircle cx='8' cy='8' r='5.86' fill='none' stroke='black' stroke-width='1.3' stroke-dasharray='1.6 2.25' stroke-linecap='round'/%3E%3C/svg%3E\") center / contain no-repeat !important;\n}\n\n.cd-step-spin {\n  --cd-ring-track: rgba(255, 255, 255, 0.20);\n  --cd-ring-head: #FFFFFF;\n  --cd-ring-clear: rgba(255, 255, 255, 0);\n  contain: strict;\n}\n\n.cd-step-spin::before,\n.cd-step-spin::after {\n  content: \"\" !important;\n  position: absolute !important;\n  left: -6px !important;\n  top: -6px !important;\n  width: 28px !important;\n  height: 28px !important;\n  border-radius: 50% !important;\n  pointer-events: none !important;\n  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3.1px), #000 calc(100% - 2.6px), #000 calc(100% - 0.5px), transparent 100%) !important;\n  mask: radial-gradient(farthest-side, transparent calc(100% - 3.1px), #000 calc(100% - 2.6px), #000 calc(100% - 0.5px), transparent 100%) !important;\n}\n\n.cd-step-spin::after {\n  background: var(--cd-ring-track) !important;\n  transform: scale(0.5) !important;\n}\n\n.cd-step-spin::before {\n  background: conic-gradient(from 0deg, var(--cd-ring-clear) 0deg, var(--cd-ring-clear) 95deg, var(--cd-ring-head) 348deg, var(--cd-ring-clear) 360deg) !important;\n  will-change: transform !important;\n  animation: cd-ring-spin 1.45s linear infinite !important;\n}\n\n[data-composer-request-card] {\n  background-color: #272E3B !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  border-radius: 14px !important;\n  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.26), 0 1px 3px rgba(0, 0, 0, 0.14) !important;\n  --tw-inset-ring-shadow: 0 0 #0000 !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n  color: var(--cd-ink-1) !important;\n  font-family: var(--cd-sans) !important;\n  overflow: hidden !important;\n}\n\n[data-composer-request-card][data-cd-ask-card=\"1\"],\n.composer-question-open [data-composer-request-card] {\n  border-radius: 16px !important;\n  padding: 10px 8px 8px !important;\n}\n\n[data-composer-request-card] > .bg-surface-elevated,\n[data-composer-request-card] > .bg-surface-elevated-secondary,\n[data-composer-request-card] > .rounded-3xl {\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\n[data-composer-request-card] h2,\n[data-composer-request-card] h3,\n[data-composer-request-card] [data-request-input-heading] {\n  font-family: var(--cd-sans) !important;\n  font-size: 15px !important;\n  line-height: 22px !important;\n  font-weight: 500 !important;\n  letter-spacing: -0.008em !important;\n  color: #F5F5F5 !important;\n}\n\n[data-composer-request-card] [role=\"radio\"],\n[data-composer-request-card] [role=\"option\"],\n[data-composer-request-card] [role=\"checkbox\"],\n[data-composer-request-card] [data-request-input-option] {\n  min-height: 44px !important;\n  padding: 6px 10px !important;\n  gap: 10px !important;\n  border-radius: 8px !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  color: #ECECEC !important;\n  transition: background-color 60ms var(--cd-ease), color 60ms var(--cd-ease) !important;\n}\n\n[data-composer-request-card] [role=\"radio\"]:hover,\n[data-composer-request-card] [role=\"option\"]:hover,\n[data-composer-request-card] [role=\"checkbox\"]:hover,\n[data-composer-request-card] [data-request-input-option]:hover {\n  background-color: rgba(255, 255, 255, 0.055) !important;\n  color: #FFFFFF !important;\n}\n\n[data-composer-request-card] [role=\"radio\"][aria-checked=\"true\"],\n[data-composer-request-card] [role=\"option\"][aria-selected=\"true\"],\n[data-composer-request-card] [role=\"checkbox\"][aria-checked=\"true\"],\n[data-composer-request-card] [data-request-input-option][data-selected=\"true\"],\n[data-composer-request-card] [data-request-input-option][aria-checked=\"true\"] {\n  background-color: rgba(255, 255, 255, 0.075) !important;\n  color: #FFFFFF !important;\n}\n\n[data-composer-request-card] [role=\"radio\"]:active,\n[data-composer-request-card] [role=\"option\"]:active,\n[data-composer-request-card] [data-request-input-option]:active {\n  background-color: rgba(255, 255, 255, 0.095) !important;\n  transition-duration: 0ms !important;\n}\n\n[data-composer-request-card] input[type=\"text\"],\n[data-composer-request-card] textarea {\n  background-color: #18191F !important;\n  border: 1px solid #3A3A3A !important;\n  border-radius: 8px !important;\n  color: #F5F5F5 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n}\n\n[data-composer-request-card] input[type=\"text\"]:focus,\n[data-composer-request-card] textarea:focus {\n  border-color: #545454 !important;\n  outline: none !important;\n  box-shadow: none !important;\n}\n\n[data-composer-request-card] kbd,\n[data-composer-request-card] [data-shortcut-badge] {\n  min-width: 24px !important;\n  height: 24px !important;\n  padding: 0 5px !important;\n  border-radius: 7px !important;\n  background-color: rgba(255, 255, 255, 0.06) !important;\n  border: 0 !important;\n  color: #A6A6A6 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\n[data-composer-request-card] button {\n  border-radius: 7px !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease), transform 50ms var(--cd-ease) !important;\n}\n\n[data-composer-request-card] button[data-request-input-dismiss] {\n  height: 26px !important;\n  color: #9E9E9E !important;\n  background-color: transparent !important;\n  border: 0 !important;\n}\n\n[data-composer-request-card] button[data-request-input-dismiss]:hover {\n  background-color: rgba(255, 255, 255, 0.07) !important;\n  color: #F5F5F5 !important;\n}\n\n[data-composer-request-card] button[data-variant=\"outline\"],\n[data-composer-request-card] button[data-color=\"outline\"] {\n  height: 28px !important;\n  min-height: 28px !important;\n  padding: 0 10px !important;\n  background-color: transparent !important;\n  border: 1px solid rgba(255, 255, 255, 0.11) !important;\n  color: #C2C2C2 !important;\n}\n\n[data-composer-request-card] button[data-variant=\"outline\"]:hover,\n[data-composer-request-card] button[data-color=\"outline\"]:hover {\n  background-color: rgba(255, 255, 255, 0.07) !important;\n  color: #F5F5F5 !important;\n}\n\n[data-composer-request-card] button[data-variant=\"primary\"],\n[data-composer-request-card] button[data-color=\"primary\"],\n[data-composer-request-card] button.bg-primary-solid,\n[data-composer-request-card] button.bg-accent-solid {\n  height: 28px !important;\n  min-height: 28px !important;\n  padding: 0 11px !important;\n  background-color: #4795EE !important;\n  color: #FFFFFF !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\n[data-composer-request-card] button[data-variant=\"primary\"]:hover,\n[data-composer-request-card] button[data-color=\"primary\"]:hover,\n[data-composer-request-card] button.bg-primary-solid:hover,\n[data-composer-request-card] button.bg-accent-solid:hover {\n  background-color: #E28365 !important;\n}\n\n[data-composer-request-card] button[data-variant=\"primary\"]:active,\n[data-composer-request-card] button[data-color=\"primary\"]:active,\n[data-composer-request-card] button.bg-primary-solid:active,\n[data-composer-request-card] button.bg-accent-solid:active {\n  background-color: #076BD9 !important;\n  transform: scale(0.98) !important;\n  transition-duration: 0ms !important;\n}\n\n[data-composer-request-card] button[data-variant=\"primary\"]:disabled,\n[data-composer-request-card] button[data-color=\"primary\"]:disabled,\n[data-composer-request-card] button.bg-primary-solid:disabled {\n  background-color: rgba(255, 255, 255, 0.055) !important;\n  color: #6E6E6E !important;\n  transform: none !important;\n}\n\n[data-thread-user-message-navigation-rail-list],\n[data-floating-navigation-rail-list] {\n  width: 20px !important;\n  min-width: 20px !important;\n  max-height: 224px !important;\n  padding: 6px 0 !important;\n  align-items: center !important;\n  contain: layout style paint !important;\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n  animation: none !important;\n  scrollbar-width: none !important;\n}\n\n[data-thread-user-message-navigation-rail-list] > div,\n[data-floating-navigation-rail-list] > div {\n  align-items: center !important;\n  width: 20px !important;\n}\n\n[data-thread-user-message-navigation-rail-list] button,\n[data-floating-navigation-rail-list] button {\n  width: 20px !important;\n  min-width: 20px !important;\n  height: 10px !important;\n  min-height: 10px !important;\n  padding: 0 !important;\n  justify-content: center !important;\n  align-items: center !important;\n  content-visibility: auto !important;\n  contain-intrinsic-size: 20px 10px !important;\n  transition: none !important;\n  transform: none !important;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n[data-app-action-timeline-scroll] [data-thread-scroll-footer],\n.footer-A8ZvKV > [data-thread-scroll-footer] {\n  position: relative !important;\n  background-color: var(--cd-surface-0) !important;\n  background-image: none !important;\n  isolation: isolate;\n}\n\n[data-app-action-timeline-scroll] [data-thread-scroll-footer]::before,\n.footer-A8ZvKV > [data-thread-scroll-footer]::before {\n  content: \"\" !important;\n  position: absolute !important;\n  left: 0 !important;\n  right: 0 !important;\n  top: -22px !important;\n  height: 22px !important;\n  pointer-events: none !important;\n  z-index: 0 !important;\n  background: linear-gradient(to bottom, rgba(14, 15, 19, 0) 0%, rgba(14, 15, 19, 0.72) 65%, #0E0F13 100%) !important;\n}\n\n[data-thread-composer-backdrop=\"true\"] {\n  background-color: transparent !important;\n  background-image: none !important;\n  position: relative !important;\n  padding-bottom: 4px !important;\n  will-change: auto !important;\n}\n\n[data-thread-composer-backdrop=\"true\"]::before {\n  content: none !important;\n  display: none !important;\n}\n\n[data-composer-layout] {\n  --composer-border-radius: 14px !important;\n  --composer-layout-surface-background: var(--cd-surface-3) !important;\n  --composer-layout-surface-fill: var(--cd-surface-3) !important;\n  --composer-layout-surface-shadow: none !important;\n  --composer-layout-surface-backdrop-filter: none !important;\n  font-family: var(--cd-sans) !important;\n}\n\n[data-thread-scroll-footer] [data-composer-placement=\"thread\"] {\n  width: calc(100% + 32px) !important;\n  max-width: calc(100% + 32px) !important;\n  margin-inline: -16px !important;\n  box-sizing: border-box !important;\n}\n\n[data-app-shell-frame][data-app-shell-trailing-sidebar-visible=\"true\"] [data-thread-scroll-footer] [data-composer-placement=\"thread\"] {\n  width: 100% !important;\n  max-width: 100% !important;\n  margin-inline: 0 !important;\n}\n\n@media (max-width: 1180px) {\n  [data-thread-scroll-footer] [data-composer-placement=\"thread\"] {\n    width: 100% !important;\n    max-width: 100% !important;\n    margin-inline: 0 !important;\n  }\n}\n\n[data-thread-scroll-footer] [data-composer-layout] {\n  max-width: var(--cd-compose-w, 765px) !important;\n  width: 100% !important;\n  margin-inline: auto !important;\n}\n\n.HomeComposer-Qhi6gi [data-composer-layout],\nhtml[data-cd-home-page=\"1\"] [data-composer-layout] {\n  max-width: 680px !important;\n  width: 100% !important;\n  margin-inline: auto !important;\n}\n\n.AnimateComposerRadius-nh5eXX,\n.AnimateComposerSurface-fWj1sq,\n.AnimateFooterSpacing-y25VRx,\n.movingComposer-D_kmN1 {\n  transition-property: background-color, border-color, opacity !important;\n  transition-duration: 70ms !important;\n}\n\n[data-composer-body] {\n  background-color: var(--cd-surface-3) !important;\n  background-image: none !important;\n  border: 1px solid var(--cd-border-subtle) !important;\n  border-radius: 14px !important;\n  box-shadow: var(--cd-shadow-composer) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  contain: layout style !important;\n  will-change: auto !important;\n  transition: none !important;\n}\n\n[data-composer-input],\n[data-composer-input] > div {\n  position: relative !important;\n  contain: layout style paint !important;\n  overflow-anchor: none !important;\n  transition: none !important;\n}\n\n[data-composer-rows],\n[data-composer-body] [class*=\"AnimatedFooterInput-\"],\n[data-composer-body] [class*=\"AnimateBodyHeight-\"],\n[data-composer-body] [class*=\"InterpolateBodyHeight-\"],\n[data-composer-body] [class*=\"Frame-\"] {\n  transition: none !important;\n}\n\n[data-composer-body]:not([data-cd-comp-mode=\"pill\"]):focus-within {\n  border-color: var(--cd-border-subtle) !important;\n  box-shadow: var(--cd-shadow-composer) !important;\n}\n\n[data-composer-body]:not([data-cd-comp-mode=\"pill\"])[data-cd-drag-over=\"1\"] {\n  border-color: var(--cd-accent-dot) !important;\n  box-shadow: inset 0 0 0 1px var(--cd-accent-dot), inset 0 0 24px -2px rgba(78, 152, 239, 0.18), 0 6px 20px rgba(0, 0, 0, 0.36) !important;\n}\n\n[data-composer-layout][data-cd-comp-root=\"pill\"] {\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  overflow: visible !important;\n  --composer-layout-surface-background: transparent !important;\n  --composer-layout-surface-fill: transparent !important;\n  --composer-layout-surface-shadow: none !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"],\n[data-composer-body][data-cd-comp-mode=\"pill\"]:focus-within,\n[data-composer-body][data-cd-comp-mode=\"pill\"][data-cd-drag-over=\"1\"] {\n  background-color: transparent !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  overflow: visible !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] > [data-composer-attachments] {\n  padding: 0 !important;\n  margin: 0 !important;\n  min-height: 0 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"][data-cd-has-att=\"1\"] > [data-composer-attachments][data-visible-attachments] {\n  position: relative !important;\n  z-index: 2 !important;\n  background-color: var(--cd-surface-3) !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  border-bottom: 0 !important;\n  border-radius: 14px 14px 0 0 !important;\n  padding: 10px 12px 0 12px !important;\n  margin: 0 0 -1px 0 !important;\n  box-sizing: border-box !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"][data-cd-has-att=\"1\"] > [data-composer-rows]::before {\n  border-top: 0 !important;\n  border-radius: 0 0 14px 14px !important;\n  box-shadow: 0 8px 18px -6px rgba(0, 0, 0, 0.24) !important;\n}\n\n[data-composer-attachments] > .flex {\n  padding: 0 !important;\n  gap: 8px !important;\n}\n\n[data-composer-attachments] div.composer-attachment-surface {\n  width: 52px !important;\n  height: 52px !important;\n  min-width: 52px !important;\n  min-height: 52px !important;\n  border-radius: 10px !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\n[data-composer-attachments] div.composer-attachment-surface > span.composer-attachment-surface {\n  border-radius: 10px !important;\n  border: 1px solid rgba(255, 255, 255, 0.10) !important;\n  box-shadow: none !important;\n  background-color: #242424 !important;\n  overflow: hidden !important;\n}\n\n[data-composer-attachments] span.composer-attachment-surface > span.composer-attachment-surface {\n  border-radius: 10px !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  background-color: transparent !important;\n}\n\n[data-composer-attachments] div.composer-attachment-surface img {\n  width: 100% !important;\n  height: 100% !important;\n  object-fit: cover !important;\n  border-radius: 10px !important;\n}\n\n[data-composer-attachments] .LoadingResultsShimmer-IzeCFB {\n  border-radius: 10px !important;\n  opacity: 0.55 !important;\n}\n\n[data-composer-attachments] div.composer-attachment-surface > button {\n  width: 18px !important;\n  height: 18px !important;\n  min-width: 18px !important;\n  min-height: 18px !important;\n  top: -5px !important;\n  right: -5px !important;\n  border-radius: 999px !important;\n  background-color: #2C2C2C !important;\n  color: #E5E5E5 !important;\n  border: 1px solid rgba(255, 255, 255, 0.16) !important;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.42) !important;\n  transition: opacity 50ms var(--cd-ease), background-color 50ms var(--cd-ease) !important;\n}\n\n[data-composer-attachments] div.composer-attachment-surface > button::before {\n  background-color: transparent !important;\n}\n\n[data-composer-attachments] div.composer-attachment-surface > button:hover {\n  background-color: #424242 !important;\n  color: #FFFFFF !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] > [data-composer-rows] {\n  position: relative !important;\n  display: grid !important;\n  grid-template-columns: minmax(0, 1fr) auto auto !important;\n  grid-template-rows: auto minmax(43px, auto) 34px !important;\n  align-items: center !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  gap: 0 !important;\n  overflow: visible !important;\n  background-color: transparent !important;\n  isolation: isolate;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] > [data-composer-rows]::before {\n  content: \"\";\n  grid-column: 1 / -1;\n  grid-row: 1 / 3;\n  align-self: stretch;\n  justify-self: stretch;\n  z-index: 0;\n  pointer-events: none;\n  border-radius: 14px;\n  box-sizing: border-box;\n  background-color: var(--cd-surface-3);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.20), 0 1px 2px rgba(0, 0, 0, 0.14);\n  transition: none;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"]:focus-within > [data-composer-rows]::before {\n  border-color: rgba(255, 255, 255, 0.08);\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.28), 0 1px 3px rgba(0, 0, 0, 0.18);\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"][data-cd-drag-over=\"1\"] > [data-composer-rows]::before {\n  border-color: var(--cd-accent-dot) !important;\n  box-shadow: inset 0 0 0 1px var(--cd-accent-dot), inset 0 0 24px -2px rgba(78, 152, 239, 0.18), 0 6px 20px rgba(0, 0, 0, 0.36) !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] > [data-composer-rows] > [data-cd-comp-input-slot=\"1\"] {\n  grid-column: 1 / -1 !important;\n  grid-row: 2 !important;\n  position: relative !important;\n  z-index: 1 !important;\n  min-width: 0 !important;\n  box-sizing: border-box !important;\n  padding: 9px 108px 9px 44px !important;\n  margin: 0 !important;\n  align-self: center !important;\n  justify-self: stretch !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-input],\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-input-layout] {\n  --composer-editor-min-height: 24px !important;\n  --composer-editor-line-height: 24px !important;\n  --composer-editor-padding: 0 !important;\n  --min-height-composer: 24px !important;\n  --padding-composer-input: 0 !important;\n  min-height: 24px !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-expansion-control] {\n  grid-column: 1 / -1 !important;\n  grid-row: 2 !important;\n  position: relative !important;\n  inset: auto !important;\n  align-self: start !important;\n  justify-self: end !important;\n  margin: 7px 9px 0 0 !important;\n  z-index: 4 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] > [data-composer-rows] > [data-cd-comp-controls-slot=\"1\"]:not([data-cd-comp-leading=\"1\"]),\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-cd-comp-trailing-wrap=\"1\"],\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-cd-comp-trailing-inner=\"1\"] {\n  display: contents !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-cd-comp-leading=\"1\"] {\n  grid-column: 3 / 4 !important;\n  grid-row: 3 !important;\n  align-self: end !important;\n  justify-self: end !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: flex-end !important;\n  gap: 6px !important;\n  height: 22px !important;\n  min-height: 22px !important;\n  max-height: 22px !important;\n  min-width: 0 !important;\n  padding: 0 !important;\n  margin: 0 16px 2px 0 !important;\n  position: static !important;\n  transform: none !important;\n  contain: none !important;\n  overflow: visible !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"][data-cd-comp-perm=\"0\"] [data-cd-comp-leading=\"1\"] {\n  margin-right: 0 !important;\n  width: 0 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-cd-comp-leading=\"1\"] > div {\n  flex: 0 0 auto !important;\n  width: auto !important;\n  min-width: 0 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-cd-comp-leading-parent=\"1\"] {\n  position: static !important;\n  transform: none !important;\n  contain: none !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"add-context\"] {\n  position: absolute !important;\n  left: 9px !important;\n  top: calc((100% - 34px) / 2) !important;\n  bottom: auto !important;\n  transform: translateY(-50%) !important;\n  width: 28px !important;\n  height: 28px !important;\n  min-width: 28px !important;\n  min-height: 28px !important;\n  border-radius: 8px !important;\n  color: #A8A8A8 !important;\n  z-index: 3 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"add-context\"]:hover {\n  background-color: #343844 !important;\n  color: #F3F3F3 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-cd-comp-actions=\"1\"] {\n  grid-column: 2 / 4 !important;\n  grid-row: 2 !important;\n  align-self: end !important;\n  justify-self: end !important;\n  display: flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n  height: 28px !important;\n  margin: 0 9px 7px 0 !important;\n  padding: 0 !important;\n  z-index: 3 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-cd-comp-meta-right=\"1\"] {\n  grid-column: 2 / 3 !important;\n  grid-row: 3 !important;\n  align-self: end !important;\n  justify-self: end !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: flex-end !important;\n  gap: 6px !important;\n  height: 22px !important;\n  min-height: 22px !important;\n  max-height: 22px !important;\n  padding: 0 !important;\n  margin: 0 6px 2px 0 !important;\n  color: #8E8E8E !important;\n  overflow: visible !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-cd-comp-meta-right=\"1\"] > div,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-cd-comp-meta-right=\"1\"] > span,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-cd-comp-leading=\"1\"] > div {\n  height: 22px !important;\n  min-height: 22px !important;\n  max-height: 22px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"][data-cd-comp-perm=\"0\"] [data-cd-comp-meta-right=\"1\"] {\n  grid-column: 2 / 4 !important;\n  margin-right: 16px !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"],\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"] {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 5px !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  letter-spacing: 0 !important;\n  color: #8E8E8E !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n  --tw-ring-offset-shadow: 0 0 #0000 !important;\n  height: 22px !important;\n  min-height: 22px !important;\n  border-radius: 6px !important;\n  padding: 0 6px !important;\n  overflow: visible !important;\n  text-box: normal !important;\n  text-box-trim: none !important;\n  transition: none !important;\n  transform: none !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"]:focus,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"]:focus-visible,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:focus,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:focus-visible {\n  box-shadow: none !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n  --tw-ring-offset-shadow: 0 0 #0000 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"]:hover,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"][data-state=\"open\"],\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:hover {\n  background-color: #252939 !important;\n  color: #F5F5F5 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"]:active,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:active {\n  background-color: #272E3B !important;\n  color: #FFFFFF !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"][data-state=\"open\"] {\n  background-color: #252939 !important;\n  color: #F5F5F5 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"] {\n  font-weight: 500 !important;\n  color: #F3F3F3 !important;\n  opacity: 1 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:disabled,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"][aria-disabled=\"true\"] {\n  opacity: 1 !important;\n  color: #D8D8D8 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:disabled .ModelPickerTriggerModelLabel-rz_zsL,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"][aria-disabled=\"true\"] .ModelPickerTriggerModelLabel-rz_zsL {\n  color: #DCDCDC !important;\n  opacity: 1 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:disabled .ModelPickerTriggerEffortText-A0zjPh,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"][aria-disabled=\"true\"] .ModelPickerTriggerEffortText-A0zjPh {\n  color: #8E8E8E !important;\n  opacity: 1 !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]::after {\n  content: \"\" !important;\n  display: inline-block !important;\n  width: 10px !important;\n  height: 10px !important;\n  flex: 0 0 10px !important;\n  margin-left: 1px !important;\n  background-color: #8E8E8E !important;\n  -webkit-mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.75 4.5L6 7.75L9.25 4.5' fill='none' stroke='black' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center / contain no-repeat !important;\n  mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.75 4.5L6 7.75L9.25 4.5' fill='none' stroke='black' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center / contain no-repeat !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"]::before {\n  content: \"\" !important;\n  display: inline-block !important;\n  width: 13px !important;\n  height: 13px !important;\n  flex: 0 0 13px !important;\n  background-color: currentColor !important;\n  -webkit-mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M8 1.75L13 3.75V7.7C13 11.05 10.85 13.7 8 14.55C5.15 13.7 3 11.05 3 7.7V3.75L8 1.75Z' fill='none' stroke='black' stroke-width='1.35' stroke-linejoin='round'/%3E%3Cpath d='M8 5.2V8.2M8 10.45V10.5' fill='none' stroke='black' stroke-width='1.4' stroke-linecap='round'/%3E%3C/svg%3E\") center / contain no-repeat !important;\n  mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M8 1.75L13 3.75V7.7C13 11.05 10.85 13.7 8 14.55C5.15 13.7 3 11.05 3 7.7V3.75L8 1.75Z' fill='none' stroke='black' stroke-width='1.35' stroke-linejoin='round'/%3E%3Cpath d='M8 5.2V8.2M8 10.45V10.5' fill='none' stroke='black' stroke-width='1.4' stroke-linecap='round'/%3E%3C/svg%3E\") center / contain no-repeat !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"] .ComposerDropdownLabelIcon-VKSlQG,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"] svg {\n  display: none !important;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"] .ComposerDropdownLabel-PL6NWE,\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"] [data-composer-dropdown-foreground],\n[data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"] span {\n  color: inherit !important;\n  font-weight: 400 !important;\n  opacity: 1 !important;\n  text-box: normal !important;\n  text-box-trim: none !important;\n}\n\n.ModelPickerTriggerModelGroup-uBOG5R {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 5px !important;\n}\n\n[data-composer-navigation-target=\"reasoning\"] svg.icon-leading {\n  display: none !important;\n}\n\n.ModelPickerTriggerInlineModeIcon-LE39Bb {\n  display: inline-block !important;\n  width: 12px !important;\n  height: 12px !important;\n  color: #4795EE !important;\n  flex-shrink: 0 !important;\n  opacity: 1 !important;\n}\n\n.ModelPickerTriggerModelLabel-rz_zsL,\n.ModelPickerTriggerModelLabel-rz_zsL span {\n  display: inline-flex !important;\n  align-items: center !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  color: #F3F3F3 !important;\n  opacity: 1 !important;\n  text-box: normal !important;\n  text-box-trim: none !important;\n}\n\n.ModelPickerTriggerEffortText-A0zjPh,\n.ModelPickerTriggerEffortText-A0zjPh span {\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  color: #8E8E8E !important;\n  opacity: 1 !important;\n  text-box: normal !important;\n  text-box-trim: none !important;\n}\n\n.ModelPickerTriggerEffortText-A0zjPh[style*=\"opacity: 0\"] {\n  filter: none !important;\n  visibility: hidden !important;\n}\n\n.thread-scroll-container .text-codex-description[data-markdown-copy=\"exclude\"],\n[data-app-action-timeline-scroll] .text-codex-description[data-markdown-copy=\"exclude\"],\n.composer-disclaimer-above {\n  display: none !important;\n}\n\n.BelowComposer-ivtxln .ComposerBannerPortal-Z8AOnR .text-codex-description {\n  font-family: var(--cd-sans) !important;\n  font-size: 11px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  color: #666666 !important;\n  padding: 4px 0 8px !important;\n  letter-spacing: 0.01em !important;\n}\n\n[data-composer-navigation-target=\"reasoning\"] > span[class*=\"Measurement\"] {\n  position: absolute !important;\n  width: 0 !important;\n  height: 0 !important;\n  overflow: hidden !important;\n  visibility: hidden !important;\n  display: block !important;\n  pointer-events: none !important;\n}\n\n[data-composer-input] .ProseMirror,\n[data-composer-input] [contenteditable=\"true\"],\n[data-composer-input] textarea {\n  background-color: var(--cd-surface-3) !important;\n  border-radius: 0 !important;\n  color: #F3F3F3 !important;\n  caret-color: #FFFFFF !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 15px !important;\n  line-height: 24px !important;\n  font-weight: 400 !important;\n  letter-spacing: 0 !important;\n  text-box: normal !important;\n  text-box-trim: none !important;\n  contain: layout style !important;\n  transition: none !important;\n}\n\n[data-composer-input] .ProseMirror p.is-editor-empty:first-child::before,\n[data-composer-input] .ProseMirror [data-placeholder]::before {\n  padding-left: 3px !important;\n  color: #878787 !important;\n  opacity: 1 !important;\n}\n\n[data-file-reference],\n[data-inline-mention-interactive] {\n  display: inline-flex !important;\n  align-items: center !important;\n  height: 22px !important;\n  padding: 0 7px !important;\n  border-radius: 6px !important;\n  background-color: #262A34 !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  color: var(--cd-ink-1) !important;\n  font-size: 12px !important;\n  line-height: 18px !important;\n  vertical-align: middle !important;\n}\n\n[data-composer-body] button.size-token-button-composer,\n[data-composer-body] button[aria-label=\"Send\"],\n[data-composer-body] button[aria-label=\"发送\"],\n[data-composer-rows] button.bg-composer-primary,\n[data-composer-body] button[aria-label=\"Start Voice\"],\n[data-composer-body] button[data-composer-voice-start],\n[data-composer-body] button[aria-label*=\"voice\" i]:not([data-dictation-button]),\n.cd-paste-queue-send-btn {\n  border-radius: 8px !important;\n  width: 28px !important;\n  height: 28px !important;\n  min-width: 28px !important;\n  min-height: 28px !important;\n  padding: 0 !important;\n  background-color: var(--cd-accent) !important;\n  color: #FFFFFF !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  opacity: 1 !important;\n  pointer-events: auto !important;\n  cursor: pointer !important;\n  transition: background-color 45ms var(--cd-ease), transform 55ms var(--cd-ease) !important;\n}\n\n[data-composer-body] button.size-token-button-composer:hover,\n[data-composer-body] button[aria-label=\"Send\"]:not(:disabled):hover,\n[data-composer-body] button[aria-label=\"发送\"]:not(:disabled):hover,\n[data-composer-rows] button.bg-composer-primary:not(:disabled):hover,\n[data-composer-body] button[aria-label=\"Start Voice\"]:hover,\n[data-composer-body] button[data-composer-voice-start]:hover,\n.cd-paste-queue-send-btn:hover {\n  background-color: var(--cd-accent-hover) !important;\n}\n\n[data-composer-body] button.size-token-button-composer:active,\n[data-composer-body] button[aria-label=\"Send\"]:not(:disabled):active,\n[data-composer-body] button[aria-label=\"发送\"]:not(:disabled):active,\n[data-composer-rows] button.bg-composer-primary:not(:disabled):active,\n[data-composer-body] button[aria-label=\"Start Voice\"]:active,\n[data-composer-body] button[data-composer-voice-start]:active,\n.cd-paste-queue-send-btn:active {\n  background-color: var(--cd-accent-active) !important;\n  transform: scale(0.97) !important;\n  transition-duration: 0ms !important;\n}\n\n[data-composer-body] button.size-token-button-composer:disabled,\n[data-composer-body] button.size-token-button-composer[aria-disabled=\"true\"],\n[data-composer-body] button.size-token-button-composer[aria-busy=\"true\"],\n[data-composer-body] button[aria-label=\"Send\"]:disabled,\n[data-composer-body] button[aria-label=\"Send\"][aria-disabled=\"true\"],\n[data-composer-body] button[aria-label=\"发送\"]:disabled,\n[data-composer-body] button[aria-label=\"发送\"][aria-disabled=\"true\"],\n[data-composer-rows] button.bg-composer-primary:disabled,\n[data-composer-rows] button.bg-composer-primary[aria-disabled=\"true\"] {\n  border-radius: 8px !important;\n  width: 28px !important;\n  height: 28px !important;\n  min-width: 28px !important;\n  min-height: 28px !important;\n  background-color: #343844 !important;\n  color: #797979 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  opacity: 1 !important;\n  transform: none !important;\n  cursor: default !important;\n  transition-duration: 0ms !important;\n}\n\n[data-composer-body] button.size-token-button-composer:disabled:hover,\n[data-composer-body] button.size-token-button-composer[aria-disabled=\"true\"]:hover,\n[data-composer-body] button.size-token-button-composer[aria-busy=\"true\"]:hover {\n  background-color: #343844 !important;\n  color: #797979 !important;\n}\n\n.cd-paste-queue-send-btn {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  flex-shrink: 0 !important;\n}\n\n[data-composer-body][data-cd-paste-ready=\"1\"] [data-cd-comp-actions=\"1\"] > button.size-token-button-composer:not(.cd-paste-queue-send-btn),\n[data-composer-body][data-cd-paste-ready=\"1\"] button[aria-label=\"Send\"]:disabled,\n[data-composer-body][data-cd-paste-ready=\"1\"] button[aria-label=\"发送\"]:disabled,\n[data-composer-body][data-cd-paste-ready=\"1\"] button[aria-label*=\"voice\" i]:not([data-dictation-button]),\n[data-composer-body][data-cd-paste-ready=\"1\"] button[aria-label*=\"语音\" i]:not([data-dictation-button]),\n[data-composer-body][data-cd-paste-ready=\"1\"] button[data-composer-voice-start] {\n  display: none !important;\n}\n\n[data-composer-body] button.size-token-button-composer svg,\n[data-composer-body] button[aria-label=\"Send\"] svg,\n[data-composer-body] button[aria-label=\"发送\"] svg,\n[data-composer-body] button[aria-label=\"Start Voice\"] svg,\n[data-composer-body] button[data-composer-voice-start] svg,\n.cd-paste-queue-send-btn svg {\n  color: inherit !important;\n}\n\n[data-composer-body] button.size-token-button-composer[aria-busy=\"true\"],\n[data-composer-body][data-cd-sending=\"1\"] button.size-token-button-composer {\n  position: relative !important;\n  border-radius: 8px !important;\n  width: 28px !important;\n  height: 28px !important;\n  min-width: 28px !important;\n  min-height: 28px !important;\n  background-color: #343844 !important;\n  color: #F3F3F3 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  opacity: 1 !important;\n  transform: none !important;\n  transition-duration: 0ms !important;\n}\n\n[data-composer-body] button.size-token-button-composer[aria-busy=\"true\"] svg,\n[data-composer-body][data-cd-sending=\"1\"] button.size-token-button-composer svg {\n  opacity: 0 !important;\n  animation: none !important;\n}\n\n@keyframes cd-sending-pulse {\n  0%, 100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  50% {\n    opacity: 0.42;\n    transform: scale(0.86);\n  }\n}\n\n[data-composer-body] button.size-token-button-composer[aria-busy=\"true\"]::after,\n[data-composer-body][data-cd-sending=\"1\"] button.size-token-button-composer::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 0 !important;\n  margin: auto !important;\n  width: 10px !important;\n  height: 10px !important;\n  border-radius: 2px !important;\n  background-color: #EC5653 !important;\n  pointer-events: none !important;\n  animation: cd-sending-pulse 1050ms ease-in-out infinite !important;\n}\n\n.HomeComposer-Qhi6gi [data-composer-body][data-cd-sending=\"1\"] [data-composer-input] .ProseMirror {\n  opacity: 0.48 !important;\n  caret-color: transparent !important;\n}\n\n[data-composer-body] button.size-token-button-composer[aria-label=\"Stop\"],\n[data-composer-body] button.size-token-button-composer[aria-label=\"停止\"],\n[data-composer-body] button.size-token-button-composer[aria-label*=\"stop\" i],\n[data-composer-body] button.size-token-button-composer.bg-neutral-solid,\n[data-composer-body] button[aria-label=\"Stop\"],\n[data-composer-body] button[aria-label=\"停止\"],\n[data-composer-body] button[aria-label*=\"stop\" i],\n[data-composer-rows] button.bg-neutral-solid {\n  position: relative !important;\n  border-radius: 8px !important;\n  width: 28px !important;\n  height: 28px !important;\n  min-width: 28px !important;\n  min-height: 28px !important;\n  background-color: #343844 !important;\n  color: #EC5653 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  opacity: 1 !important;\n  transition-duration: 0ms !important;\n}\n\n[data-composer-body] button.size-token-button-composer[aria-label=\"Stop\"] svg,\n[data-composer-body] button.size-token-button-composer[aria-label=\"停止\"] svg,\n[data-composer-body] button.size-token-button-composer[aria-label*=\"stop\" i] svg,\n[data-composer-body] button.size-token-button-composer.bg-neutral-solid svg,\n[data-composer-body] button[aria-label=\"Stop\"] svg,\n[data-composer-body] button[aria-label=\"停止\"] svg,\n[data-composer-body] button[aria-label*=\"stop\" i] svg,\n[data-composer-rows] button.bg-neutral-solid svg {\n  opacity: 0 !important;\n}\n\n[data-composer-body] button.size-token-button-composer[aria-label=\"Stop\"]::after,\n[data-composer-body] button.size-token-button-composer[aria-label=\"停止\"]::after,\n[data-composer-body] button.size-token-button-composer[aria-label*=\"stop\" i]::after,\n[data-composer-body] button.size-token-button-composer.bg-neutral-solid::after,\n[data-composer-body] button[aria-label=\"Stop\"]::after,\n[data-composer-body] button[aria-label=\"停止\"]::after,\n[data-composer-body] button[aria-label*=\"stop\" i]::after,\n[data-composer-rows] button.bg-neutral-solid::after {\n  content: \"\" !important;\n  position: absolute !important;\n  inset: 0 !important;\n  margin: auto !important;\n  width: 10px !important;\n  height: 10px !important;\n  border-radius: 2px !important;\n  background-color: #EC5653 !important;\n  pointer-events: none !important;\n  animation: none !important;\n}\n\n[data-composer-body] button[aria-label=\"Stop\"]:not(:disabled):hover,\n[data-composer-body] button[aria-label=\"停止\"]:not(:disabled):hover,\n[data-composer-body] button[aria-label*=\"stop\" i]:not(:disabled):hover,\n[data-composer-rows] button.bg-neutral-solid:not(:disabled):hover {\n  background-color: #464646 !important;\n  color: #FF6B68 !important;\n}\n\n[data-composer-body] button[data-dictation-button] {\n  color: var(--cd-ink-2) !important;\n  border-radius: 8px !important;\n}\n\n[data-composer-body] button[data-dictation-button]:hover {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  color: #FFFFFF !important;\n}\n\n[data-thread-scroll-footer] button[aria-label=\"Scroll to bottom\"],\n[data-thread-scroll-footer] button[aria-label*=\"bottom\" i],\n[data-thread-scroll-footer] button[aria-label*=\"底部\"],\n[data-thread-scroll-footer] button[aria-label*=\"最下部\"],\n[data-thread-scroll-footer] button[aria-label*=\"맨 아래\"] {\n  background-color: var(--cd-surface-3) !important;\n  border: 1px solid var(--cd-border-subtle) !important;\n  color: var(--cd-ink-1) !important;\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.32) !important;\n  transition: background-color 60ms var(--cd-ease), scale 50ms var(--cd-ease) !important;\n}\n\n[data-thread-scroll-footer] button[aria-label=\"Scroll to bottom\"]:hover,\n[data-thread-scroll-footer] button[aria-label*=\"bottom\" i]:hover,\n[data-thread-scroll-footer] button[aria-label*=\"底部\"]:hover,\n[data-thread-scroll-footer] button[aria-label*=\"最下部\"]:hover,\n[data-thread-scroll-footer] button[aria-label*=\"맨 아래\"]:hover {\n  background-color: #3A3A3A !important;\n}\n\n[data-thread-scroll-footer] button[aria-label=\"Scroll to bottom\"]:active,\n[data-thread-scroll-footer] button[aria-label*=\"bottom\" i]:active,\n[data-thread-scroll-footer] button[aria-label*=\"底部\"]:active,\n[data-thread-scroll-footer] button[aria-label*=\"最下部\"]:active,\n[data-thread-scroll-footer] button[aria-label*=\"맨 아래\"]:active {\n  scale: 0.94 !important;\n}\n\n.cd-paste-tray {\n  grid-column: 1 / -1 !important;\n  grid-row: 1 !important;\n  position: relative !important;\n  z-index: 2 !important;\n  display: flex !important;\n  flex-wrap: wrap !important;\n  gap: 8px !important;\n  width: 100% !important;\n  padding: 10px 12px 4px 12px !important;\n  box-sizing: border-box !important;\n}\n\n.cd-paste-doc-tile {\n  position: relative !important;\n  width: 132px !important;\n  min-width: 132px !important;\n  max-width: 132px !important;\n  height: 104px !important;\n  min-height: 104px !important;\n  max-height: 104px !important;\n  padding: 10px 11px 9px 11px !important;\n  border-radius: 12px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  justify-content: space-between !important;\n  box-sizing: border-box !important;\n  background-color: #343844 !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  cursor: pointer !important;\n  user-select: none !important;\n  font-family: var(--cd-sans) !important;\n  contain: layout style;\n  transition: background-color 50ms var(--cd-ease), border-color 50ms var(--cd-ease) !important;\n}\n\n.cd-paste-doc-tile:hover {\n  background-color: #404040 !important;\n  border-color: rgba(255, 255, 255, 0.16) !important;\n}\n\n.cd-paste-tile-top {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 4px !important;\n}\n\n.cd-paste-tile-badge {\n  display: inline-flex !important;\n  align-items: center !important;\n  height: 18px !important;\n  padding: 0 5px !important;\n  border-radius: 5px !important;\n  background-color: rgba(78, 152, 239, 0.18) !important;\n  color: #E28E70 !important;\n  font-size: 10px !important;\n  line-height: 14px !important;\n  font-weight: 600 !important;\n  letter-spacing: 0.03em !important;\n}\n\n.cd-paste-tile-lines {\n  font-size: 11px !important;\n  line-height: 14px !important;\n  color: var(--cd-ink-3) !important;\n  font-variant-numeric: tabular-nums !important;\n  transition: opacity 50ms var(--cd-ease) !important;\n}\n\n.cd-paste-doc-tile:hover .cd-paste-tile-lines {\n  opacity: 0 !important;\n}\n\n.cd-paste-tile-body {\n  min-width: 0 !important;\n  overflow: hidden !important;\n}\n\n.cd-paste-tile-name {\n  font-size: 11px !important;\n  line-height: 15px !important;\n  font-weight: 600 !important;\n  color: #F5F5F5 !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n  margin-bottom: 2px !important;\n}\n\n.cd-paste-tile-body > span {\n  display: -webkit-box !important;\n  -webkit-box-orient: vertical !important;\n  -webkit-line-clamp: 2 !important;\n  overflow: hidden !important;\n  max-height: 32px !important;\n  font-size: 11px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  color: var(--cd-ink-3) !important;\n  word-break: break-word !important;\n}\n\n.cd-paste-tile-rm {\n  position: absolute !important;\n  top: 6px !important;\n  right: 6px !important;\n  width: 20px !important;\n  height: 20px !important;\n  border: 1px solid rgba(255, 255, 255, 0.12) !important;\n  border-radius: 50% !important;\n  background-color: #2B2B2B !important;\n  color: #D4D4D4 !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  padding: 0 !important;\n  opacity: 0 !important;\n  pointer-events: none !important;\n  cursor: pointer !important;\n  transition: opacity 50ms var(--cd-ease), background-color 50ms var(--cd-ease) !important;\n}\n\n.cd-paste-doc-tile:hover .cd-paste-tile-rm,\n.cd-paste-tile-rm:focus-visible {\n  opacity: 1 !important;\n  pointer-events: auto !important;\n}\n\n.cd-paste-tile-rm:hover {\n  background-color: #4A4A4A !important;\n  color: #FFFFFF !important;\n}\n\n.cd-txt-modal-backdrop {\n  position: fixed !important;\n  inset: 0 !important;\n  z-index: 99990 !important;\n  background-color: rgba(0, 0, 0, 0.56) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  padding: 24px !important;\n}\n\n.cd-txt-modal {\n  width: min(680px, 92vw) !important;\n  max-height: 82vh !important;\n  display: flex !important;\n  flex-direction: column !important;\n  background-color: var(--cd-surface-2) !important;\n  border: 1px solid var(--cd-border-subtle) !important;\n  border-radius: 16px !important;\n  box-shadow: var(--cd-shadow-dialog) !important;\n  overflow: hidden !important;\n  font-family: var(--cd-sans) !important;\n  color: var(--cd-ink-1) !important;\n  opacity: 1 !important;\n  animation: none !important;\n  transform: none !important;\n}\n\n.cd-txt-modal-hd {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 12px !important;\n  padding: 14px 16px !important;\n  border-bottom: 1px solid var(--cd-border-default) !important;\n}\n\n.cd-txt-modal-title {\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 600 !important;\n  color: var(--cd-ink-1) !important;\n}\n\n.cd-txt-modal-pre {\n  margin: 0 !important;\n  padding: 14px 16px !important;\n  flex: 1 1 auto !important;\n  overflow: auto !important;\n  white-space: pre-wrap !important;\n  word-break: break-word !important;\n  font-family: var(--cd-mono) !important;\n  font-size: 13px !important;\n  line-height: 19px !important;\n  color: var(--cd-ink-1) !important;\n  background-color: var(--cd-surface-1) !important;\n}\n\n.cd-txt-modal-ft {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: flex-end !important;\n  gap: 8px !important;\n  padding: 12px 16px !important;\n  border-top: 1px solid var(--cd-border-default) !important;\n}\n\n.cd-txt-modal-btn {\n  height: 30px !important;\n  padding: 0 12px !important;\n  border-radius: 8px !important;\n  border: 1px solid var(--cd-border-subtle) !important;\n  background-color: var(--cd-surface-3) !important;\n  color: var(--cd-ink-1) !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  font-weight: 500 !important;\n  cursor: pointer !important;\n}\n\n.cd-txt-modal-btn:hover {\n  background-color: #3D3D3D !important;\n}\n\n.cd-txt-modal-btn-primary {\n  background-color: var(--cd-accent) !important;\n  border-color: transparent !important;\n  color: #FFFFFF !important;\n}\n\n.cd-txt-modal-btn-primary:hover {\n  background-color: var(--cd-accent-hover) !important;\n}\n\n[data-home-feed-viewport] h1,\n[data-dot-greeting],\n[style*=\"--vt-splash-screen-headline\"],\n[style*=\"--vt-splash-screen-headline\"] .heading-xl,\n[style*=\"--vt-splash-screen-headline\"] span {\n  font-family: Georgia, \"Source Han Serif SC\", \"Noto Serif SC\", \"Songti SC\", \"STSong\", \"SimSun\", serif !important;\n  font-size: 28px !important;\n  line-height: 36px !important;\n  font-weight: 400 !important;\n  letter-spacing: -0.01em !important;\n  color: var(--cd-ink-strong) !important;\n  text-align: center !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"below\"] {\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  margin-top: 6px !important;\n  padding-inline: 2px !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] {\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  overflow: visible !important;\n  --composer-rail-tuck: 0px !important;\n  --composer-rail-overlap: 0px !important;\n  font-family: var(--cd-sans) !important;\n  color: #ECECEC !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"]::before,\n[data-composer-rail][data-composer-rail-placement=\"above\"]::after {\n  content: none !important;\n  display: none !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] [data-composer-rail-item]:not([data-composer-rail-item=\"exiting\"]) {\n  background-color: #202020 !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.085) !important;\n  border-radius: 12px !important;\n  box-shadow: none !important;\n  margin: 0 0 8px 0 !important;\n  padding: 8px 12px !important;\n  overflow: hidden !important;\n  contain: layout style;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] [data-composer-rail-item=\"exiting\"] {\n  background-color: transparent !important;\n  border-color: transparent !important;\n  margin: 0 !important;\n  padding-block: 0 !important;\n  opacity: 0 !important;\n  pointer-events: none !important;\n  box-shadow: none !important;\n  transition: grid-template-rows 80ms ease-out, opacity 60ms ease-out !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] [data-composer-rail-item]::before,\n[data-composer-rail][data-composer-rail-placement=\"above\"] [data-composer-rail-item]::after {\n  content: none !important;\n  display: none !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] [data-composer-rail-item] > div,\n[data-composer-rail][data-composer-rail-placement=\"above\"] .bg-surface-elevated-secondary,\n[data-composer-rail][data-composer-rail-placement=\"above\"] .bg-surface-elevated {\n  background-color: transparent !important;\n  border-color: rgba(255, 255, 255, 0.06) !important;\n  box-shadow: none !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] .border-subtle {\n  border-color: rgba(255, 255, 255, 0.06) !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] .text-secondary,\n[data-composer-rail][data-composer-rail-placement=\"above\"] .text-default {\n  font-size: 13px !important;\n  line-height: 20px !important;\n  color: #ECECEC !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] .text-codex-description,\n[data-composer-rail][data-composer-rail-placement=\"above\"] .text-tertiary {\n  font-size: 12px !important;\n  line-height: 17px !important;\n  color: #8E8E8E !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] button {\n  height: 26px !important;\n  min-height: 26px !important;\n  border-radius: 7px !important;\n  color: #A6A6A6 !important;\n  font-size: 12px !important;\n  font-weight: 500 !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] button:hover {\n  background-color: rgba(255, 255, 255, 0.085) !important;\n  color: #FFFFFF !important;\n}\n\n[data-composer-rail][data-composer-rail-placement=\"above\"] img.composer-attachment-surface {\n  border-radius: 6px !important;\n  border: 1px solid rgba(255, 255, 255, 0.12) !important;\n}\n\n[data-thread-composer-backdrop] aside[role=\"status\"],\n.thread-composer-column aside[role=\"status\"] {\n  margin: 0 0 8px 0 !important;\n  padding: 0 !important;\n}\n\n[data-thread-composer-backdrop] aside[role=\"status\"] > div,\n.thread-composer-column aside[role=\"status\"] > div {\n  width: 100% !important;\n  background-color: #202020 !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  border-radius: 10px !important;\n  box-shadow: none !important;\n  padding: 6px 34px 6px 10px !important;\n  min-height: 32px !important;\n  justify-content: flex-start !important;\n  gap: 8px !important;\n  font-family: var(--cd-sans) !important;\n}\n\n[data-thread-composer-backdrop] aside[role=\"status\"] > div > :first-child,\n.thread-composer-column aside[role=\"status\"] > div > :first-child {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  color: #CFCFCF !important;\n  border: 0 !important;\n  border-radius: 5px !important;\n  font-size: 11px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  padding: 1px 6px !important;\n  letter-spacing: 0.02em !important;\n}\n\n[data-thread-composer-backdrop] aside[role=\"status\"] span,\n.thread-composer-column aside[role=\"status\"] span {\n  font-size: 13px !important;\n  line-height: 18px !important;\n  color: #A8A8A8 !important;\n}\n\n[data-thread-composer-backdrop] aside[role=\"status\"] button.underline,\n.thread-composer-column aside[role=\"status\"] button.underline {\n  text-decoration: none !important;\n  background-color: rgba(255, 255, 255, 0.075) !important;\n  color: #EDEDED !important;\n  border: 0 !important;\n  border-radius: 6px !important;\n  padding: 2px 8px !important;\n  height: 22px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n}\n\n[data-thread-composer-backdrop] aside[role=\"status\"] button.underline:hover,\n.thread-composer-column aside[role=\"status\"] button.underline:hover {\n  background-color: rgba(255, 255, 255, 0.13) !important;\n  color: #FFFFFF !important;\n}\n\n[data-thread-composer-backdrop] aside[role=\"status\"] button[aria-label*=\"Dismiss\" i],\n.thread-composer-column aside[role=\"status\"] button[aria-label*=\"Dismiss\" i],\n[data-thread-composer-backdrop] aside[role=\"status\"] button:last-child:not(.underline),\n.thread-composer-column aside[role=\"status\"] button:last-child:not(.underline) {\n  width: 24px !important;\n  height: 24px !important;\n  border-radius: 6px !important;\n  color: #888888 !important;\n}\n\n[data-thread-composer-backdrop] aside[role=\"status\"] button[aria-label*=\"Dismiss\" i]:hover,\n.thread-composer-column aside[role=\"status\"] button[aria-label*=\"Dismiss\" i]:hover,\n[data-thread-composer-backdrop] aside[role=\"status\"] button:last-child:not(.underline):hover,\n.thread-composer-column aside[role=\"status\"] button:last-child:not(.underline):hover {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  color: #F3F3F3 !important;\n}\n\n[data-composer-utility-rail] {\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  padding: 0 2px !important;\n  min-height: 30px !important;\n}\n\n[data-composer-utility-rail] .ComposerFooter-WlpjXt {\n  padding: 2px 0 !important;\n}\n\n[data-composer-utility-bar-scroll-area] {\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n  animation: none !important;\n}\n\n[data-composer-utility-bar-scroll-area] button {\n  height: 26px !important;\n  min-height: 26px !important;\n  padding: 0 9px !important;\n  border-radius: 7px !important;\n  background-color: rgba(255, 255, 255, 0.045) !important;\n  border: 1px solid rgba(255, 255, 255, 0.075) !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  letter-spacing: 0 !important;\n  color: #A8A8A8 !important;\n  text-box: normal !important;\n  text-box-trim: none !important;\n  transition: background-color 50ms var(--cd-ease), border-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\n[data-composer-utility-bar-scroll-area] button:hover,\n[data-composer-utility-bar-scroll-area] button[data-state=\"open\"] {\n  background-color: #262A34 !important;\n  border-color: rgba(255, 255, 255, 0.14) !important;\n  color: #F5F5F5 !important;\n}\n\n[data-composer-utility-bar-scroll-area] .ClearableSelectorTriggerClearButton-ptXjVD {\n  padding: 0 !important;\n  width: 26px !important;\n  min-width: 26px !important;\n  border: 0 !important;\n  background-color: transparent !important;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n@keyframes cd-imessage-glide {\n  0% {\n    transform: translate3d(var(--cd-fly-x, -42px), var(--cd-fly-y, 156px), 0) scale(0.86);\n  }\n  100% {\n    transform: translate3d(0, 0, 0) scale(1);\n  }\n}\n\n@keyframes cd-imessage-fade {\n  0% {\n    opacity: 0.32;\n  }\n  100% {\n    opacity: 1;\n  }\n}\n\n@keyframes cd-imessage-stream-glide {\n  0% {\n    transform: translate3d(0, var(--cd-stream-push, 68px), 0);\n  }\n  100% {\n    transform: translate3d(0, 0, 0);\n  }\n}\n\n@keyframes cd-composer-recoil {\n  0% {\n    transform: translate3d(0, 0, 0) scale(1);\n  }\n  28% {\n    transform: translate3d(0, 1px, 0) scale(0.992);\n  }\n  100% {\n    transform: translate3d(0, 0, 0) scale(1);\n  }\n}\n\n@keyframes cd-agent-handoff {\n  0% {\n    opacity: 0;\n    transform: translate3d(0, 12px, 0);\n  }\n  100% {\n    opacity: 1;\n    transform: translate3d(0, 0, 0);\n  }\n}\n\n@keyframes cd-assistant-reveal {\n  0% {\n    opacity: 0;\n    transform: translate3d(0, 6px, 0);\n  }\n  100% {\n    opacity: 1;\n    transform: translate3d(0, 0, 0);\n  }\n}\n\n@keyframes cd-scroll-flash {\n  0% {\n    box-shadow: 0 0 0 2px rgba(78, 152, 239, 0.55), 0 0 18px rgba(78, 152, 239, 0.22);\n  }\n  100% {\n    box-shadow: 0 0 0 0 rgba(78, 152, 239, 0);\n  }\n}\n\n.cd-turn-flight-unclip {\n  overflow: visible !important;\n  overflow-y: visible !important;\n  position: relative !important;\n  z-index: 6 !important;\n}\n\n.cd-imessage-launch {\n  animation:\n    cd-imessage-glide 430ms var(--cd-imessage-spring) both,\n    cd-imessage-fade 55ms ease-out both !important;\n  transform-origin: 86% 100% !important;\n  will-change: transform, opacity;\n}\n\n.cd-imessage-stream-shift {\n  animation: cd-imessage-stream-glide 370ms var(--cd-imessage-spring) both !important;\n  will-change: transform;\n}\n\n[data-composer-body][data-cd-comp-mode=\"pill\"].cd-composer-fired > [data-composer-rows]::before,\n[data-composer-body]:not([data-cd-comp-mode=\"pill\"]).cd-composer-fired {\n  transform-origin: 50% 50% !important;\n  animation: cd-composer-recoil 160ms cubic-bezier(0.2, 0, 0, 1) both !important;\n  will-change: transform;\n}\n\n.cd-turn-launched [data-cd-status-row=\"1\"],\n.cd-turn-launched .cd-instant-wrap {\n  animation: cd-agent-handoff 230ms var(--cd-ease-out) 70ms both !important;\n}\n\n.cd-assistant-reveal {\n  animation: cd-assistant-reveal 160ms var(--cd-ease-out) both;\n}\n\n.cd-scroll-flash {\n  animation: cd-scroll-flash 950ms ease-out both !important;\n  border-radius: 12px !important;\n}\n\n@keyframes cd-ring-spin {\n  from {\n    transform: scale(0.5) rotate(0deg);\n  }\n  to {\n    transform: scale(0.5) rotate(360deg);\n  }\n}\n\n.app-shell-left-panel .LoadingIndicator-w0ICuC,\n[data-app-action-sidebar-thread-row] .LoadingIndicator-w0ICuC,\n[data-sidebar-archive-chatgpt-id] .LoadingIndicator-w0ICuC {\n  --cd-ring-track: rgba(255, 255, 255, 0.16);\n  --cd-ring-head: rgba(255, 255, 255, 0.84);\n  --cd-ring-clear: rgba(255, 255, 255, 0);\n  position: relative !important;\n  display: inline-block !important;\n  width: 16px !important;\n  height: 16px !important;\n  min-width: 16px !important;\n  min-height: 16px !important;\n  animation: none !important;\n  contain: strict;\n  z-index: 3 !important;\n  flex-shrink: 0 !important;\n}\n\n.app-shell-left-panel .LoadingIndicator-w0ICuC::before,\n.app-shell-left-panel .LoadingIndicator-w0ICuC::after,\n[data-app-action-sidebar-thread-row] .LoadingIndicator-w0ICuC::before,\n[data-app-action-sidebar-thread-row] .LoadingIndicator-w0ICuC::after,\n[data-sidebar-archive-chatgpt-id] .LoadingIndicator-w0ICuC::before,\n[data-sidebar-archive-chatgpt-id] .LoadingIndicator-w0ICuC::after {\n  content: \"\" !important;\n  position: absolute !important;\n  left: -6px !important;\n  top: -6px !important;\n  inset: auto !important;\n  width: 28px !important;\n  height: 28px !important;\n  border: 0 !important;\n  border-radius: 50% !important;\n  pointer-events: none !important;\n  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3.1px), #000 calc(100% - 2.6px), #000 calc(100% - 0.5px), transparent 100%) !important;\n  mask: radial-gradient(farthest-side, transparent calc(100% - 3.1px), #000 calc(100% - 2.6px), #000 calc(100% - 0.5px), transparent 100%) !important;\n}\n\n.app-shell-left-panel .LoadingIndicator-w0ICuC::after,\n[data-app-action-sidebar-thread-row] .LoadingIndicator-w0ICuC::after,\n[data-sidebar-archive-chatgpt-id] .LoadingIndicator-w0ICuC::after {\n  background: var(--cd-ring-track) !important;\n  transform: scale(0.5) !important;\n}\n\n.app-shell-left-panel .LoadingIndicator-w0ICuC::before,\n[data-app-action-sidebar-thread-row] .LoadingIndicator-w0ICuC::before,\n[data-sidebar-archive-chatgpt-id] .LoadingIndicator-w0ICuC::before {\n  background: conic-gradient(from 0deg, var(--cd-ring-clear) 0deg, var(--cd-ring-clear) 95deg, var(--cd-ring-head) 348deg, var(--cd-ring-clear) 360deg) !important;\n  will-change: transform !important;\n  animation: cd-ring-spin 1.45s linear infinite !important;\n}\n\n[data-cd-switching=\"1\"] [data-app-action-timeline-scroll],\n[data-cd-switching=\"1\"] .thread-scroll-container {\n  overflow-anchor: none !important;\n  scroll-behavior: auto !important;\n  transition: none !important;\n}\n\n[data-cd-switching=\"1\"] [data-virtualized-turn] {\n  animation: none !important;\n  transition: none !important;\n}\n\n@keyframes cd-wm-play-a {\n  from {\n    transform: translate3d(0, var(--cd-wm-start, 0px), 0);\n  }\n  to {\n    transform: translate3d(0, var(--cd-wm-end, 0px), 0);\n  }\n}\n\n@keyframes cd-wm-play-b {\n  from {\n    transform: translate3d(0, var(--cd-wm-start, 0px), 0);\n  }\n  to {\n    transform: translate3d(0, var(--cd-wm-end, 0px), 0);\n  }\n}\n\n@keyframes cd-wm-tail-fade {\n  from {\n    opacity: 0.001;\n  }\n  to {\n    opacity: 1;\n  }\n}\n\n@keyframes cd-wm-depart {\n  0% {\n    opacity: 1;\n    transform: scale(1);\n    width: 20px;\n    margin-right: 7px;\n  }\n  100% {\n    opacity: 0;\n    transform: scale(0.35);\n    width: 0;\n    margin-right: 0;\n  }\n}\n\n.cd-dot-ind {\n  position: relative !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 20px !important;\n  height: 20px !important;\n  flex-shrink: 0 !important;\n  margin-right: 7px !important;\n  vertical-align: middle !important;\n  overflow: clip !important;\n  contain: strict;\n}\n\n.cd-dot-ind[data-cd-dot-stage=\"depart\"] {\n  animation: cd-wm-depart 380ms var(--cd-ease-out) forwards !important;\n}\n\n.cd-wm-layer {\n  position: absolute !important;\n  inset: 0 !important;\n  z-index: 0 !important;\n  opacity: 0.001 !important;\n  pointer-events: none !important;\n}\n\n.cd-wm-layer[data-cd-wm-active=\"1\"] {\n  opacity: 1 !important;\n  z-index: 2 !important;\n}\n\n.cd-wm-layer[data-cd-wm-fade=\"1\"] {\n  z-index: 3 !important;\n  animation: cd-wm-tail-fade 320ms ease both !important;\n}\n\n.cd-wm-box {\n  width: 20px !important;\n  height: 20px !important;\n  overflow: hidden !important;\n  display: block !important;\n  box-shadow: inset 0 0 0 1px transparent;\n}\n\n.cd-wm-strip {\n  display: block !important;\n  width: 20px !important;\n  height: var(--cd-wm-h, 800px) !important;\n  background-repeat: no-repeat !important;\n  background-size: 100% 100% !important;\n  transform: translate3d(0, var(--cd-wm-start, 0px), 0);\n  backface-visibility: hidden !important;\n  will-change: transform;\n}\n\n.cd-wm-layer[data-cd-wm-held=\"1\"] .cd-wm-strip {\n  animation: none !important;\n}\n\n.cd-wm-layer[data-cd-wm-play=\"a\"] .cd-wm-strip {\n  animation-name: cd-wm-play-a !important;\n  animation-duration: var(--cd-wm-dur, 1333ms) !important;\n  animation-timing-function: var(--cd-wm-ease, steps(40, jump-none)) !important;\n  animation-iteration-count: var(--cd-wm-iter, infinite) !important;\n  animation-fill-mode: both !important;\n}\n\n.cd-wm-layer[data-cd-wm-play=\"b\"] .cd-wm-strip {\n  animation-name: cd-wm-play-b !important;\n  animation-duration: var(--cd-wm-dur, 1333ms) !important;\n  animation-timing-function: var(--cd-wm-ease, steps(40, jump-none)) !important;\n  animation-iteration-count: var(--cd-wm-iter, infinite) !important;\n  animation-fill-mode: both !important;\n}\n\n@keyframes cd-soft-shimmer {\n  0%,\n  12% {\n    background-position: 100% 0;\n  }\n  88%,\n  100% {\n    background-position: -100% 0;\n  }\n}\n\n[data-cd-native-ic=\"1\"] {\n  display: none !important;\n}\n\n[data-cd-dot-host=\"1\"] {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 20px !important;\n  height: 20px !important;\n  min-width: 20px !important;\n  min-height: 20px !important;\n  flex-shrink: 0 !important;\n  vertical-align: middle !important;\n}\n\n[data-cd-dot-host=\"1\"] > .cd-dot-ind {\n  margin-right: 0 !important;\n}\n\n[data-cd-status-wrap=\"1\"] {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: flex-start !important;\n  gap: 6px !important;\n}\n\n[data-cd-status-wrap=\"1\"] > .cd-dot-ind {\n  margin-right: 0 !important;\n}\n\n[data-cd-status-row=\"1\"] {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: flex-start !important;\n  gap: 4px !important;\n  min-height: 24px !important;\n}\n\n[data-cd-status-row=\"1\"] .cd-shimmer-text,\n.cd-instant-row .cd-shimmer-text {\n  background-image: linear-gradient(\n    115deg,\n    #8C8C8C 0%,\n    #8C8C8C 34%,\n    #AFAFAF 40.5%,\n    #D6D6D6 45.5%,\n    #F5F5F5 50%,\n    #D6D6D6 54.5%,\n    #AFAFAF 59.5%,\n    #8C8C8C 66%,\n    #8C8C8C 100%\n  ) !important;\n  background-size: 260% 100% !important;\n  -webkit-background-clip: text !important;\n  background-clip: text !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  animation: cd-soft-shimmer 3.2s cubic-bezier(0.36, 0, 0.64, 1) infinite !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  contain: paint;\n}\n\n.cd-instant-wrap {\n  max-width: var(--cd-reading-w, 733px) !important;\n  margin: 10px auto 6px !important;\n  padding: 0 2px !important;\n}\n\n.cd-instant-row {\n  display: inline-flex !important;\n  align-items: center !important;\n  min-height: 24px !important;\n}\n\n.cd-new-divider {\n  display: block !important;\n  width: 100% !important;\n  max-width: var(--cd-reading-w, 733px) !important;\n  margin: 18px auto 14px !important;\n  user-select: none !important;\n  pointer-events: none !important;\n  opacity: 1;\n  transition: opacity 180ms var(--cd-ease);\n}\n\n.cd-new-divider[data-cd-new-float] {\n  position: relative !important;\n  height: 0 !important;\n  min-height: 0 !important;\n  max-height: 0 !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  max-width: none !important;\n  overflow: visible !important;\n  z-index: 4 !important;\n}\n\n.cd-new-divider .cd-new-track {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  width: 100% !important;\n  max-width: var(--cd-reading-w, 733px) !important;\n  margin-inline: auto !important;\n  height: 16px !important;\n}\n\n.cd-new-divider[data-cd-new-float=\"gap\"] .cd-new-track {\n  position: absolute !important;\n  left: 0 !important;\n  right: 0 !important;\n  top: 8px !important;\n}\n\n.cd-new-divider[data-cd-new-float=\"top\"] .cd-new-track {\n  position: absolute !important;\n  left: 0 !important;\n  right: 0 !important;\n  top: -24px !important;\n}\n\n.cd-new-divider.cd-new-leaving {\n  opacity: 0 !important;\n}\n\n.cd-new-divider .cd-new-line {\n  flex: 1 1 auto !important;\n  height: 6px !important;\n  background-repeat: repeat-x !important;\n  background-position: center !important;\n  background-size: 12px 6px !important;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='6' viewBox='0 0 12 6'%3E%3Cpath d='M0 3 Q3 0.5 6 3 T12 3' fill='none' stroke='%236D4335' stroke-width='1.15' stroke-linecap='round'/%3E%3C/svg%3E\") !important;\n}\n\n.cd-new-divider .cd-new-line-l {\n  -webkit-mask-image: linear-gradient(to right, transparent, #000 12px, #000 calc(100% - 4px), transparent);\n  mask-image: linear-gradient(to right, transparent, #000 12px, #000 calc(100% - 4px), transparent);\n}\n\n.cd-new-divider .cd-new-line-r {\n  -webkit-mask-image: linear-gradient(to right, transparent, #000 4px, #000 calc(100% - 12px), transparent);\n  mask-image: linear-gradient(to right, transparent, #000 4px, #000 calc(100% - 12px), transparent);\n}\n\n.cd-new-divider .cd-new-label {\n  flex-shrink: 0 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 11px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  letter-spacing: 0.04em !important;\n  color: #9A9A9A !important;\n}\n\nhtml[data-cd-window-hidden=\"1\"] .cd-wm-strip,\nhtml[data-cd-win-unfocused=\"1\"] .cd-wm-strip,\nhtml[data-cd-window-hidden=\"1\"] .cd-shimmer-text,\nhtml[data-cd-win-unfocused=\"1\"] .cd-shimmer-text,\nhtml[data-cd-window-hidden=\"1\"] [data-shimmer-visibility-root],\nhtml[data-cd-win-unfocused=\"1\"] [data-shimmer-visibility-root],\nhtml[data-cd-window-hidden=\"1\"] .LoadingResultsShimmer-IzeCFB,\nhtml[data-cd-win-unfocused=\"1\"] .LoadingResultsShimmer-IzeCFB,\nhtml[data-cd-window-hidden=\"1\"] .FastTrackParticles-a2HMle .TrackParticle-S3uVaU,\nhtml[data-cd-win-unfocused=\"1\"] .FastTrackParticles-a2HMle .TrackParticle-S3uVaU,\nhtml[data-cd-window-hidden=\"1\"] .TrackParticles-_dFYGl .TrackParticle-S3uVaU,\nhtml[data-cd-win-unfocused=\"1\"] .TrackParticles-_dFYGl .TrackParticle-S3uVaU,\nhtml[data-cd-window-hidden=\"1\"] .TintedMask-okl5cz::before,\nhtml[data-cd-win-unfocused=\"1\"] .TintedMask-okl5cz::before,\nhtml[data-cd-window-hidden=\"1\"] .cd-dot-ind,\nhtml[data-cd-win-unfocused=\"1\"] .cd-dot-ind,\nhtml[data-cd-window-hidden=\"1\"] .cd-wm-layer,\nhtml[data-cd-win-unfocused=\"1\"] .cd-wm-layer,\nhtml[data-cd-window-hidden=\"1\"] .animate-spin,\nhtml[data-cd-win-unfocused=\"1\"] .animate-spin,\nhtml[data-cd-window-hidden=\"1\"] .animate-pulse,\nhtml[data-cd-win-unfocused=\"1\"] .animate-pulse,\nhtml[data-cd-window-hidden=\"1\"] .animate-ping,\nhtml[data-cd-win-unfocused=\"1\"] .animate-ping,\nhtml[data-cd-window-hidden=\"1\"] .animate-bounce,\nhtml[data-cd-win-unfocused=\"1\"] .animate-bounce,\nhtml[data-cd-window-hidden=\"1\"] .LoadingIndicator-w0ICuC::before,\nhtml[data-cd-win-unfocused=\"1\"] .LoadingIndicator-w0ICuC::before,\nhtml[data-cd-window-hidden=\"1\"] .cd-step-spin::before,\nhtml[data-cd-win-unfocused=\"1\"] .cd-step-spin::before,\nhtml[data-cd-window-hidden=\"1\"] [data-composer-body] button.size-token-button-composer[aria-busy=\"true\"]::after,\nhtml[data-cd-win-unfocused=\"1\"] [data-composer-body] button.size-token-button-composer[aria-busy=\"true\"]::after,\nhtml[data-cd-window-hidden=\"1\"] [data-composer-body][data-cd-sending=\"1\"] button.size-token-button-composer::after,\nhtml[data-cd-win-unfocused=\"1\"] [data-composer-body][data-cd-sending=\"1\"] button.size-token-button-composer::after {\n  animation-play-state: paused !important;\n  will-change: auto !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .cd-imessage-launch,\n  .cd-imessage-stream-shift,\n  [data-composer-body][data-cd-comp-mode=\"pill\"].cd-composer-fired > [data-composer-rows]::before,\n  [data-composer-body]:not([data-cd-comp-mode=\"pill\"]).cd-composer-fired,\n  .cd-assistant-reveal,\n  .cd-scroll-flash,\n  .cd-wm-strip,\n  .cd-shimmer-text,\n  .LoadingIndicator-w0ICuC::before,\n  .cd-step-spin::before,\n  [data-composer-body] button.size-token-button-composer[aria-busy=\"true\"]::after,\n  [data-composer-body][data-cd-sending=\"1\"] button.size-token-button-composer::after,\n  [role=\"dialog\"],\n  .codex-dialog,\n  .Modal-jjEbVG,\n  .settings-dialog,\n  .cd-txt-modal,\n  .codex-dialog-overlay,\n  .settings-dialog-backdrop,\n  .ModalBackdrop-pe1l3v,\n  [data-state=\"open\"][data-radix-dialog-overlay] {\n    animation: none !important;\n    will-change: auto !important;\n  }\n\n  .cd-shimmer-text {\n    background-image: none !important;\n    -webkit-text-fill-color: currentColor !important;\n    color: var(--cd-ink-2) !important;\n  }\n\n  button:active {\n    transform: none !important;\n  }\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n.app-shell-left-panel button[aria-label=\"Usage\"],\n[data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"]) {\n  --color-usage-meter-track: rgba(255, 255, 255, 0.15);\n  border-radius: 999px !important;\n  color: #ECECEC !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\n.app-shell-left-panel button[aria-label=\"Usage\"]:hover,\n.app-shell-left-panel button[aria-label=\"Usage\"][data-state=\"open\"],\n[data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"]):hover,\n[data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"])[data-state=\"open\"] {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  color: #FFFFFF !important;\n}\n\n.app-shell-left-panel button[aria-label=\"Usage\"] .symbol-mijoZZ,\n[data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"]) .symbol-mijoZZ {\n  color: #A9B1C0 !important;\n}\n\n.app-shell-left-panel button[aria-label=\"Usage\"]:hover .symbol-mijoZZ,\n.app-shell-left-panel button[aria-label=\"Usage\"][data-state=\"open\"] .symbol-mijoZZ,\n[data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"]):hover .symbol-mijoZZ,\n[data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"])[data-state=\"open\"] .symbol-mijoZZ {\n  color: #ECECEC !important;\n}\n\n.compactRows-Ivn7on {\n  background-color: #262626 !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.10) !important;\n  border-radius: 14px !important;\n  box-shadow: var(--cd-shadow-popover) !important;\n  color: var(--cd-ink-1) !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\n.compactRows-Ivn7on .structuredTitle-bVT8Ix {\n  border-bottom-color: rgba(255, 255, 255, 0.07) !important;\n}\n\n.compactRows-Ivn7on .titleText-cCLEZv {\n  color: var(--cd-ink-3) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n}\n\n.compactRows-Ivn7on button[data-variant=\"outline\"],\n.compactRows-Ivn7on button.border {\n  background-color: #2E2E2E !important;\n  border: 1px solid rgba(255, 255, 255, 0.09) !important;\n  border-radius: 8px !important;\n  color: var(--cd-ink-1) !important;\n  box-shadow: none !important;\n}\n\n.compactRows-Ivn7on button[data-variant=\"outline\"]:hover,\n.compactRows-Ivn7on button.border:hover {\n  background-color: #343844 !important;\n  color: #FFFFFF !important;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\nhtml[data-theme=\"light\"] {\n  --cd-surface-0: #FFFFFF;\n  --cd-surface-1: #F5F5F7;\n  --cd-surface-2: #EEF0F4;\n  --cd-surface-3: #FFFFFF;\n  --cd-surface-card: #F5F7FA;\n  --cd-surface-bubble: #E6F1FF;\n  --cd-surface-code: #F4F2EC;\n  --cd-surface-code-inline: #EFECE5;\n  --cd-surface-hover: #E9EEF7;\n  --cd-surface-hover-strong: #DFDBD0;\n  --cd-surface-selected: #DDEAFF;\n  --cd-surface-selected-hover: #E1DDD3;\n  --cd-ink-strong: #161923;\n  --cd-ink-1: #1D1D1F;\n  --cd-ink-2: #414654;\n  --cd-ink-3: #5B6270;\n  --cd-ink-4: #8A867D;\n  --cd-ink-italic: #524F49;\n  --cd-border-subtle: rgba(26, 25, 24, 0.085);\n  --cd-border-default: #DFE2E9;\n  --cd-border-header: #DDEAFF;\n  --cd-border-strong: #CFC9BC;\n  --cd-border-quote: #CFC9BC;\n  --cd-accent: #076BD9;\n  --cd-accent-hover: #0058B7;\n  --cd-accent-active: #004EAE;\n  --cd-accent-dot: #076BD9;\n  --cd-link: #1D5FA7;\n  --cd-link-hover: #144A86;\n  --cd-good: #2E7D4A;\n  --cd-diff-add: #007B14;\n  --cd-diff-del: #B62E30;\n  --cd-diff-mod: #895902;\n  --cd-warn: #B47514;\n  --cd-bad: #C43D38;\n  --syntax-comment: #76787D;\n  --syntax-keyword: #9828A0;\n  --syntax-string: #2E7D32;\n  --syntax-number: #9E540B;\n  --syntax-boolean: #0E7490;\n  --syntax-function: #1D5FA7;\n  --syntax-class: #8F6200;\n  --syntax-type: #9E540B;\n  --syntax-variable: #C4383B;\n  --syntax-property: #9E540B;\n  --syntax-attr: #9E540B;\n  --syntax-tag: #C4383B;\n  --syntax-operator: #0E7490;\n  --syntax-punctuation: #524F49;\n  --syntax-regexp: #2E7D32;\n  --syntax-meta: #1D5FA7;\n  --syntax-builtin: #8F6200;\n  --syntax-add: #007B14;\n  --syntax-del: #B62E30;\n  --cd-selection: rgba(0, 102, 204, 0.18);\n  --cd-selection-fg: #1D1D1F;\n  --cd-focus-ring: rgba(26, 25, 24, 0.34);\n  --cd-switch-bg: #D5CFC3;\n  --cd-switch-border: rgba(26, 25, 24, 0.12);\n  --cd-settings-card-bg: #FFFFFF;\n  --cd-settings-card-border: rgba(26, 25, 24, 0.085);\n  --cd-settings-btn-bg: #FFFFFF;\n  --cd-settings-btn-hover: #EFECE5;\n  --cd-settings-btn-border: rgba(26, 25, 24, 0.13);\n  --cd-settings-btn-hover-border: rgba(26, 25, 24, 0.22);\n  --cd-settings-btn-fg: #1D1D1F;\n  --cd-settings-btn-hover-fg: #161923;\n  --cd-hover: rgba(26, 25, 24, 0.055);\n  --cd-highlight-top: inset 0 1px 0 rgba(255, 255, 255, 0.9);\n  --cd-shadow-composer: 0 2px 10px rgba(26, 25, 24, 0.045), 0 1px 2px rgba(26, 25, 24, 0.03);\n  --cd-shadow-popover: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 8px 24px rgba(26, 25, 24, 0.12), 0 2px 6px rgba(26, 25, 24, 0.06);\n  --cd-shadow-dialog: inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 16px 38px -8px rgba(26, 25, 24, 0.18), 0 4px 12px -2px rgba(26, 25, 24, 0.08);\n  --app-color-background-surface: #FFFFFF !important;\n  --app-color-background-surface-under: #F5F5F7 !important;\n  --app-color-background-primary: #FFFFFF !important;\n  --app-color-background-elevated-primary: #FFFFFF !important;\n  --app-color-background-elevated-primary-opaque: #FFFFFF !important;\n  --app-color-background-elevated-secondary: #F5F5F7 !important;\n  --app-color-background-elevated-secondary-opaque: #F5F5F7 !important;\n  --app-color-background-application-menu: #FFFFFF !important;\n  --app-color-background-control: #FFFFFF !important;\n  --app-color-background-editor-opaque: #FFFFFF !important;\n  --app-color-foreground: #1D1D1F !important;\n  --app-color-text-foreground: #1D1D1F !important;\n  --app-color-text-foreground-secondary: #414654 !important;\n  --color-surface: #FFFFFF !important;\n  --color-surface-elevated: #FFFFFF !important;\n  --color-surface-elevated-secondary: #F5F5F7 !important;\n  --color-background-surface-elevated-secondary: #F5F5F7 !important;\n  --color-background-surface: #FFFFFF !important;\n  --color-surface-secondary: #F5F5F7 !important;\n  --color-surface-tertiary: #E9EEF7 !important;\n  --color-background-panel: #FFFFFF !important;\n  --color-background-execution-output: #F4F2EC !important;\n  --color-codex-terminal-background: #F4F2EC !important;\n  --color-codex-terminal-foreground: #1D1D1F !important;\n  --color-background-user-message: #E6F1FF !important;\n  --color-text-user-message: #1D1D1F !important;\n  --color-foreground: #1D1D1F !important;\n  --color-text: #1D1D1F !important;\n  --color-text-prose: #1D1D1F !important;\n  --color-text-primary: #1D1D1F !important;\n  --color-text-secondary: #414654 !important;\n  --color-text-tertiary: #5B6270 !important;\n  --color-text-link: #0058B7 !important;\n  --color-text-link-primary: #0058B7 !important;\n  --color-text-accent: #076BD9 !important;\n  --app-color-text-link: #0058B7 !important;\n  --app-color-text-link-primary: #0058B7 !important;\n  --app-color-text-accent: #076BD9 !important;\n  --color-border: #DFE2E9 !important;\n  --color-unread: #076BD9 !important;\n  --color-chart-purple: #0058B7 !important;\n  --color-text-chat-accent-purple: #0058B7 !important;\n  --color-persistent-solid: #B86D24 !important;\n  --color-text-persistent: #A65E18 !important;\n  --color-token-bg-primary: #FFFFFF !important;\n  --color-token-side-bar-background: #F5F5F7 !important;\n  --color-token-text-primary: #1D1D1F !important;\n  --color-token-border: #DFE2E9 !important;\n  --color-token-dropdown-background: #FFFFFF !important;\n  color-scheme: light !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-singlebar=\"1\"] [data-app-shell-main-pane=\"true\"]::after {\n  background: linear-gradient(to bottom, #FFFFFF 0%, rgba(250, 249, 246, 0) 100%);\n}\n\nhtml[data-theme=\"light\"] [data-app-action-timeline-scroll] [data-thread-scroll-footer],\nhtml[data-theme=\"light\"] .footer-A8ZvKV > [data-thread-scroll-footer] {\n  background-color: #FFFFFF !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-action-timeline-scroll] [data-thread-scroll-footer]::before,\nhtml[data-theme=\"light\"] .footer-A8ZvKV > [data-thread-scroll-footer]::before {\n  background: linear-gradient(to bottom, rgba(250, 249, 246, 0) 0%, rgba(250, 249, 246, 0.72) 65%, #FFFFFF 100%) !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop=\"true\"] {\n  background-color: transparent !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop=\"true\"]::before {\n  content: none !important;\n  display: none !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-action-sidebar-scroll]::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .Navigation-bibgtK::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] [data-sidebar-navigation-root]::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .app-shell-left-panel .overflow-y-auto::-webkit-scrollbar-thumb {\n  background-color: transparent !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-action-sidebar-scroll]:hover::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .Navigation-bibgtK:hover::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] [data-sidebar-navigation-root]:hover::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .app-shell-left-panel .overflow-y-auto:hover::-webkit-scrollbar-thumb {\n  background-color: rgba(26, 25, 24, 0.16) !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-action-timeline-scroll]::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] [data-composer-body]::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] [role=\"menu\"]::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] [data-radix-menu-content]::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .Menu-FcZccz::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .ViewTrack-MubBQo::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .ViewPanel-7FY74b::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .ModelList-I4a0SH::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] [data-radix-scroll-area-viewport]::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .CodeBlock-zu1QM3 pre::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .CodeSurface-UAMd1A pre::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .TableScroller-ZhMTLB::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .settings-dialog-content::-webkit-scrollbar-thumb,\nhtml[data-theme=\"light\"] .cd-txt-modal-pre::-webkit-scrollbar-thumb {\n  background-color: rgba(26, 25, 24, 0.16);\n}\n\nhtml[data-theme=\"light\"] [data-app-action-timeline-scroll]::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-scroll]::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .Navigation-bibgtK::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] [data-sidebar-navigation-root]::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .app-shell-left-panel .overflow-y-auto::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] [data-composer-body]::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] [role=\"menu\"]::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] [data-radix-menu-content]::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .Menu-FcZccz::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .ViewTrack-MubBQo::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .ViewPanel-7FY74b::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .ModelList-I4a0SH::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] [data-radix-scroll-area-viewport]::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .CodeBlock-zu1QM3 pre::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .CodeSurface-UAMd1A pre::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .TableScroller-ZhMTLB::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .settings-dialog-content::-webkit-scrollbar-thumb:hover,\nhtml[data-theme=\"light\"] .cd-txt-modal-pre::-webkit-scrollbar-thumb:hover {\n  background-color: rgba(26, 25, 24, 0.30) !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] {\n  background-color: #F5F5F7 !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-singlebar=\"1\"] [data-app-shell-frame][data-app-shell-sidebar-open=\"false\"] [data-cd-menubar-row=\"1\"] {\n  background-color: #FFFFFF !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-singlebar=\"1\"] [data-app-shell-frame][data-app-shell-sidebar-open=\"false\"][data-app-shell-docking-peek=\"true\"] [data-cd-menubar-row=\"1\"] {\n  background-color: #F5F5F7 !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menuitem\"],\nhtml[data-theme=\"light\"][data-cd-singlebar=\"1\"][data-cd-settings-page=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menuitem\"] {\n  color: #9C968A !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"]:hover [role=\"menuitem\"],\nhtml[data-theme=\"light\"][data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"]:focus-within [role=\"menuitem\"] {\n  color: #4D4A44 !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menuitem\"]:hover,\nhtml[data-theme=\"light\"][data-cd-singlebar=\"1\"] [data-cd-menubar-row=\"1\"] [role=\"menuitem\"][data-state=\"open\"] {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"],\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] button,\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"button\"] {\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [data-app-shell-main-titlebar=\"true\"] button {\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] button:hover,\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"button\"]:hover {\n  background-color: #E9EEF7 !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .bg-primary-solid,\nhtml[data-theme=\"light\"] button.bg-primary-solid,\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] button.bg-primary-solid {\n  background-color: #0E0F13 !important;\n  border-color: transparent !important;\n  color: #FFFFFF !important;\n}\n\nhtml[data-theme=\"light\"] .bg-primary-solid:not(:disabled):hover,\nhtml[data-theme=\"light\"] button.bg-primary-solid:not(:disabled):hover,\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] button.bg-primary-solid:not(:disabled):hover {\n  background-color: #414654 !important;\n  color: #FFFFFF !important;\n}\n\nhtml[data-theme=\"light\"] .bg-primary-solid svg,\nhtml[data-theme=\"light\"] button.bg-primary-solid svg {\n  color: inherit !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-win-unfocused=\"1\"] [data-app-shell-titlebar=\"true\"] [data-app-shell-main-titlebar=\"true\"] button {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full,\nhtml[data-theme=\"light\"] [role=\"group\"][aria-label=\"Composer mode\"] {\n  background-color: #EEF0F4 !important;\n  border: 1px solid rgba(26, 25, 24, 0.10) !important;\n  box-shadow: none !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full .bg-background-mode-toggle-track,\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full > span:first-child,\nhtml[data-theme=\"light\"] [role=\"group\"][aria-label=\"Composer mode\"] .bg-background-mode-toggle-track,\nhtml[data-theme=\"light\"] [role=\"group\"][aria-label=\"Composer mode\"] > span:first-child {\n  background-color: transparent !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full [class*=\"indicator-\"],\nhtml[data-theme=\"light\"] [role=\"group\"][aria-label=\"Composer mode\"] [class*=\"indicator-\"] {\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(26, 25, 24, 0.08) !important;\n  box-shadow: 0 1px 3px rgba(26, 25, 24, 0.08) !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full button,\nhtml[data-theme=\"light\"] [role=\"group\"][aria-label=\"Composer mode\"] button {\n  color: #524F49 !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full button[aria-pressed=\"true\"],\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full button[data-state=\"on\"],\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full button[data-active=\"true\"],\nhtml[data-theme=\"light\"] [role=\"group\"][aria-label=\"Composer mode\"] button[aria-pressed=\"true\"],\nhtml[data-theme=\"light\"] [role=\"group\"][aria-label=\"Composer mode\"] button[data-state=\"on\"],\nhtml[data-theme=\"light\"] [role=\"group\"][aria-label=\"Composer mode\"] button[data-active=\"true\"] {\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-titlebar=\"true\"] [role=\"group\"].rounded-full button:hover,\nhtml[data-theme=\"light\"] [role=\"group\"][aria-label=\"Composer mode\"] button:hover {\n  background-color: transparent !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-utility-rail] {\n  background-color: transparent !important;\n  border: 0 !important;\n  color: #524F49 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-utility-bar-scroll-area] button {\n  background-color: rgba(26, 25, 24, 0.04) !important;\n  border-color: rgba(26, 25, 24, 0.09) !important;\n  color: #524F49 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-utility-bar-scroll-area] button:hover,\nhtml[data-theme=\"light\"] [data-composer-utility-bar-scroll-area] button[data-state=\"open\"] {\n  background-color: #E9EEF7 !important;\n  border-color: rgba(26, 25, 24, 0.16) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-utility-bar-scroll-area] .ClearableSelectorTriggerClearButton-ptXjVD {\n  background-color: transparent !important;\n  border: 0 !important;\n}\n\nhtml[data-theme=\"light\"] [data-radix-menu-content][data-cd-search-menu=\"1\"] {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n}\n\nhtml[data-theme=\"light\"] [data-radix-menu-content][data-cd-search-menu=\"1\"] > div:first-child {\n  background-color: #F4F2EC !important;\n  border-color: rgba(26, 25, 24, 0.085) !important;\n}\n\nhtml[data-theme=\"light\"] [data-radix-menu-content][data-cd-search-menu=\"1\"] > div:first-child:focus-within {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.20) !important;\n}\n\nhtml[data-theme=\"light\"] [data-radix-menu-content][data-cd-search-menu=\"1\"] input {\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-radix-menu-content][data-cd-search-menu=\"1\"] input::placeholder {\n  color: #8A867D !important;\n}\n\nhtml[data-theme=\"light\"] [data-radix-menu-content][data-cd-search-menu=\"1\"] [role=\"menuitem\"] {\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-radix-menu-content][data-cd-search-menu=\"1\"] [role=\"separator\"],\nhtml[data-theme=\"light\"] [data-radix-menu-content][data-cd-search-menu=\"1\"] .border-t {\n  border-color: rgba(26, 25, 24, 0.08) !important;\n}\n\nhtml[data-theme=\"light\"] .text-codex-description {\n  color: #7C7870 !important;\n}\n\nhtml[data-theme=\"light\"] .app-shell-left-panel [data-sidebar-nav-list] button:not([data-uniform]):not([data-size=\"3xs\"]),\nhtml[data-theme=\"light\"] .app-shell-left-panel [data-sidebar-nav-list] a,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row],\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id],\nhtml[data-theme=\"light\"] [data-app-action-sidebar-project-row] {\n  --cd-row-fill: #F5F5F7;\n  --row-bg: #F5F5F7;\n  background-color: #F5F5F7 !important;\n  color: #3D3B37 !important;\n}\n\nhtml[data-theme=\"light\"] .app-shell-left-panel [data-sidebar-nav-list] button:not([data-uniform]):not([data-size=\"3xs\"]):hover,\nhtml[data-theme=\"light\"] .app-shell-left-panel [data-sidebar-nav-list] a:hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row]:hover,\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id]:hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-project-row]:hover {\n  --cd-row-fill: #E9EEF7;\n  --row-bg: #E9EEF7;\n  background-color: #E9EEF7 !important;\n  color: #181715 !important;\n}\n\nhtml[data-theme=\"light\"] .app-shell-left-panel [data-sidebar-nav-list] button:not([data-uniform]):not([data-size=\"3xs\"])[aria-current=\"page\"],\nhtml[data-theme=\"light\"] .app-shell-left-panel [data-sidebar-nav-list] a[aria-current=\"page\"],\nhtml[data-theme=\"light\"] .app-shell-left-panel [data-sidebar-nav-list] button:not([data-uniform]):not([data-size=\"3xs\"])[aria-selected=\"true\"],\nhtml[data-theme=\"light\"] .app-shell-left-panel [data-sidebar-nav-list] a[aria-selected=\"true\"],\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-active=\"true\"]:not([data-cd-opt-desel=\"1\"]),\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]),\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row][data-cd-opt-sel=\"1\"],\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id][aria-current=\"page\"]:not([data-cd-opt-desel=\"1\"]),\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id][data-cd-opt-sel=\"1\"] {\n  --cd-row-fill: #DDEAFF;\n  --row-bg: #DDEAFF;\n  background-color: #DDEAFF !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-active=\"true\"]:not([data-cd-opt-desel=\"1\"]):hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row][data-cd-opt-sel=\"1\"]:hover,\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id][aria-current=\"page\"]:not([data-cd-opt-desel=\"1\"]):hover,\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id][data-cd-opt-sel=\"1\"]:hover {\n  --cd-row-fill: #E1DDD3;\n  --row-bg: #E1DDD3;\n  background-color: #E1DDD3 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row][data-cd-pressing=\"1\"],\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row]:active,\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id][data-cd-pressing=\"1\"],\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id]:active {\n  --cd-row-fill: #DFDBD0;\n  --row-bg: #DFDBD0;\n  background-color: #DFDBD0 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] h1,\nhtml[data-theme=\"light\"] [data-turn-transcript] h2,\nhtml[data-theme=\"light\"] [data-turn-transcript] h3,\nhtml[data-theme=\"light\"] [data-turn-transcript] h4,\nhtml[data-theme=\"light\"] [data-turn-transcript] strong,\nhtml[data-theme=\"light\"] [data-turn-transcript] b,\nhtml[data-theme=\"light\"] [data-turn-transcript] [data-markdown-table=\"true\"] th,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa h1,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa h2,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa h3,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa h4,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa strong,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa b,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa th,\nhtml[data-theme=\"light\"] .TableHeaderCell-esYSpn {\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] [data-markdown-table=\"true\"] th,\nhtml[data-theme=\"light\"] .TableHeaderCell-esYSpn,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa th {\n  border-bottom-color: #DAD5CA !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] [data-markdown-table=\"true\"] td,\nhtml[data-theme=\"light\"] .TableCell-WcsygL,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa td {\n  border-bottom-color: rgba(26, 25, 24, 0.08) !important;\n}\n\nhtml[data-theme=\"light\"] .TableContainer-UfIOz_ button:hover {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .TableContainer-UfIOz_ .rounded-full.bg-surface {\n  background-color: #F5F7FA !important;\n  border-color: rgba(26, 25, 24, 0.09) !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-main-pane=\"true\"] .max-w-120 > .overflow-hidden,\nhtml[data-theme=\"light\"] [data-app-shell-main-pane=\"true\"] .max-w-120 > a,\nhtml[data-theme=\"light\"] [data-app-shell-main-pane=\"true\"] .max-w-120 > button,\nhtml[data-theme=\"light\"] [data-app-shell-main-pane=\"true\"] .max-w-120 > div > button,\nhtml[data-theme=\"light\"] [data-app-shell-main-pane=\"true\"] .max-w-120 > div > a {\n  background-color: #F5F7FA !important;\n  border-color: rgba(26, 25, 24, 0.09) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-shell-main-pane=\"true\"] .max-w-120 > .overflow-hidden:hover,\nhtml[data-theme=\"light\"] [data-app-shell-main-pane=\"true\"] .max-w-120 > a:hover,\nhtml[data-theme=\"light\"] [data-app-shell-main-pane=\"true\"] .max-w-120 > button:hover,\nhtml[data-theme=\"light\"] [data-app-shell-main-pane=\"true\"] .max-w-120 > div > button:hover,\nhtml[data-theme=\"light\"] [data-app-shell-main-pane=\"true\"] .max-w-120 > div > a:hover {\n  background-color: #E9EEF7 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] li::marker,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa li::marker {\n  color: #7D7970 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] li ul > li::marker,\nhtml[data-theme=\"light\"] [data-turn-transcript] li ol > li::marker,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa li ul > li::marker,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa li ol > li::marker {\n  color: #9A9488 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] hr {\n  border-top-color: rgba(26, 25, 24, 0.12) !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] kbd {\n  background-color: #F2EFE9 !important;\n  border-color: #D2CCC0 !important;\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] mark {\n  background-color: rgba(235, 190, 68, 0.28) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] a[href] {\n  color: #1D5FA7 !important;\n  text-decoration-color: rgba(29, 95, 167, 0.36) !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] a[href]:hover {\n  color: #144A86 !important;\n  text-decoration-color: #144A86 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] a[href^=\"file:\"] {\n  background-color: #EFECE5 !important;\n  color: #1D5FA7 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] a[href^=\"file:\"]:hover {\n  background-color: #E9EEF7 !important;\n  color: #144A86 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert {\n  background-color: #F5F7FA !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert-note {\n  background-color: rgba(29, 95, 167, 0.07) !important;\n  border-inline-start-color: #1D5FA7 !important;\n}\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert-note .markdown-alert-title { color: #1D5FA7 !important; }\n\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert-tip {\n  background-color: rgba(46, 125, 74, 0.08) !important;\n  border-inline-start-color: #2E7D4A !important;\n}\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert-tip .markdown-alert-title { color: #2E7D4A !important; }\n\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert-important {\n  background-color: rgba(152, 40, 160, 0.07) !important;\n  border-inline-start-color: #9828A0 !important;\n}\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert-important .markdown-alert-title { color: #8A2292 !important; }\n\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert-warning {\n  background-color: rgba(180, 117, 20, 0.09) !important;\n  border-inline-start-color: #B47514 !important;\n}\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert-warning .markdown-alert-title { color: #9A610C !important; }\n\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert-caution {\n  background-color: rgba(196, 61, 56, 0.08) !important;\n  border-inline-start-color: #C43D38 !important;\n}\nhtml[data-theme=\"light\"] [data-turn-transcript] .markdown-alert-caution .markdown-alert-title { color: #B62E30 !important; }\n\nhtml[data-theme=\"light\"] [data-turn-transcript] details {\n  background-color: #F5F7FA !important;\n  border-color: #DFE2E9 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] img {\n  outline-color: rgba(26, 25, 24, 0.10) !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] :not(pre) > code,\nhtml[data-theme=\"light\"] [data-turn-transcript] .InlineCode-Cddi3Y,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa :not(pre) > code,\nhtml[data-theme=\"light\"] .MarkdownRoot-rZKhxa .InlineCode-Cddi3Y {\n  background-color: #EFECE5 !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-user-message-bubble=\"true\"] :not(pre) > code,\nhtml[data-theme=\"light\"] [data-user-message-bubble=\"true\"] .InlineCode-Cddi3Y {\n  background-color: #E3DFD5 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] blockquote :not(pre) > code,\nhtml[data-theme=\"light\"] [data-turn-transcript] blockquote .InlineCode-Cddi3Y {\n  background-color: #E7E3D9 !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] td > code,\nhtml[data-theme=\"light\"] [data-turn-transcript] th > code,\nhtml[data-theme=\"light\"] [data-turn-transcript] td > .InlineCode-Cddi3Y,\nhtml[data-theme=\"light\"] [data-turn-transcript] th > .InlineCode-Cddi3Y {\n  background-color: transparent !important;\n  color: inherit !important;\n}\n\nhtml[data-theme=\"light\"] .Root-iW7ipz {\n  background-color: #F5F7FA !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .Root-iW7ipz .ActionBar-KWWAct,\nhtml[data-theme=\"light\"] .CodeBlock-zu1QM3 > header,\nhtml[data-theme=\"light\"] .CodeBlock-zu1QM3 > .border-b,\nhtml[data-theme=\"light\"] .CodeSurface-UAMd1A > header {\n  background-color: #EEF0F4 !important;\n  border-bottom: 1px solid rgba(26, 25, 24, 0.08) !important;\n  color: #5E5D59 !important;\n}\n\nhtml[data-theme=\"light\"] .Root-iW7ipz .ActionBar-KWWAct svg,\nhtml[data-theme=\"light\"] .Root-iW7ipz .ActionBar-KWWAct button {\n  color: #5E5D59 !important;\n}\n\nhtml[data-theme=\"light\"] .Root-iW7ipz .ActionBar-KWWAct button:hover,\nhtml[data-theme=\"light\"] .CodeBlock-zu1QM3 button:hover,\nhtml[data-theme=\"light\"] .CodeSurface-UAMd1A button:hover {\n  background-color: rgba(26, 25, 24, 0.07) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .Root-iW7ipz .CodeContent-ybJ8Tl {\n  background-color: #F5F7FA !important;\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] .loading-shimmer-pure-text,\nhtml[data-theme=\"light\"] .loading-shimmer,\nhtml[data-theme=\"light\"] .loading-shimmer-subtle,\nhtml[data-theme=\"light\"] .loading-shimmer-working {\n  --loading-shimmer-foreground: #5B6270 !important;\n  --loading-shimmer-base: #7C7870 !important;\n  --loading-shimmer-highlight: #1D1D1F !important;\n  --shimmer-text-secondary: #7C7870 !important;\n  --shimmer-contrast: rgba(26, 25, 24, 0.82) !important;\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] pre code,\nhtml[data-theme=\"light\"] .CodeBlock-zu1QM3 code,\nhtml[data-theme=\"light\"] .CodeSurface-UAMd1A code {\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-comment,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-quote { color: #76787D !important; }\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-doctag,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-formula,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-keyword { color: #9828A0 !important; }\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-deletion,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-name,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-section,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-selector-tag,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-subst { color: #C4383B !important; }\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-literal,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-operator { color: #0E7490 !important; }\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-addition,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-attribute,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-string,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-regexp { color: #2E7D32 !important; }\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-selector-class,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-selector-pseudo,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-template-variable,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-type,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-variable,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-number,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-attr { color: #9E540B !important; }\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-bullet,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-link,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-meta,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-selector-id,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-symbol,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-title { color: #1D5FA7 !important; }\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-built_in,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-class,\nhtml[data-theme=\"light\"] [data-turn-transcript] .hljs-title.class_ { color: #8F6200 !important; }\n\nhtml[data-theme=\"light\"] [data-file-reference],\nhtml[data-theme=\"light\"] [data-inline-mention-interactive] {\n  background-color: #EFECE5 !important;\n  border-color: rgba(26, 25, 24, 0.11) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-file-reference]:hover,\nhtml[data-theme=\"light\"] [data-inline-mention-interactive]:hover {\n  background-color: #E6E2D8 !important;\n  border-color: rgba(26, 25, 24, 0.18) !important;\n}\n\nhtml[data-theme=\"light\"] [data-file-reference] [data-appearance=\"inline-mention\"],\nhtml[data-theme=\"light\"] [data-file-reference] [data-appearance=\"inline-mention\"] span,\nhtml[data-theme=\"light\"] [data-file-reference] svg {\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] a[data-inline-mention-interactive] [data-appearance=\"inline-mention\"],\nhtml[data-theme=\"light\"] a[data-inline-mention-interactive] [data-appearance=\"inline-mention\"] span,\nhtml[data-theme=\"light\"] a[data-inline-mention-interactive] svg,\nhtml[data-theme=\"light\"] [data-turn-transcript] [data-appearance=\"inline-mention\"][data-tone=\"accent\"] {\n  color: #1D5FA7 !important;\n}\n\nhtml[data-theme=\"light\"] [data-file-reference] [data-appearance=\"inline-mention\"][data-tone=\"accent\"],\nhtml[data-theme=\"light\"] [data-file-reference] [data-appearance=\"inline-mention\"][data-tone=\"accent\"] span {\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-input] .ProseMirror,\nhtml[data-theme=\"light\"] [data-composer-input] [contenteditable=\"true\"],\nhtml[data-theme=\"light\"] [data-composer-input] textarea {\n  background-color: #FFFFFF !important;\n  color: #161923 !important;\n  caret-color: #0E0F13 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-input] .ProseMirror p.is-editor-empty:first-child::before,\nhtml[data-theme=\"light\"] [data-composer-input] .ProseMirror [data-placeholder]::before {\n  color: #8C877E !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"add-context\"] {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"add-context\"]:hover {\n  background-color: #EFECE5 !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"],\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"] {\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n  --tw-ring-offset-shadow: 0 0 #0000 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"],\nhtml[data-theme=\"light\"] .ModelPickerTriggerModelLabel-rz_zsL,\nhtml[data-theme=\"light\"] .ModelPickerTriggerModelLabel-rz_zsL span {\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]::after {\n  background-color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] .ModelPickerTriggerEffortText-A0zjPh,\nhtml[data-theme=\"light\"] .ModelPickerTriggerEffortText-A0zjPh span {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:disabled,\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"][aria-disabled=\"true\"] {\n  color: #414654 !important;\n  opacity: 1 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"] {\n  color: #4A4740 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"]:hover,\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"][data-state=\"open\"],\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:hover,\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"][data-state=\"open\"] {\n  background-color: rgba(26, 25, 24, 0.05) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"permissions\"]:active,\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:active {\n  background-color: #E5E0D5 !important;\n  color: #141312 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"][data-cd-has-att=\"1\"] > [data-composer-attachments][data-visible-attachments] {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.085) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"][data-cd-has-att=\"1\"] > [data-composer-rows]::before {\n  box-shadow: 0 8px 18px -6px rgba(26, 25, 24, 0.09) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-attachments] div.composer-attachment-surface > span.composer-attachment-surface {\n  background-color: #F2EFE9 !important;\n  border-color: rgba(26, 25, 24, 0.11) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-attachments] span.composer-attachment-surface > span.composer-attachment-surface {\n  background-color: transparent !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-attachments] div.composer-attachment-surface > button {\n  background-color: #FFFFFF !important;\n  color: #524F49 !important;\n  border-color: rgba(26, 25, 24, 0.14) !important;\n  box-shadow: 0 2px 5px rgba(26, 25, 24, 0.14) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-attachments] div.composer-attachment-surface > button:hover {\n  background-color: #E9EEF7 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"],\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"]:focus-within,\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"][data-cd-drag-over=\"1\"] {\n  background-color: transparent !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body]:not([data-cd-comp-mode=\"pill\"]) {\n  border-color: rgba(26, 25, 24, 0.11) !important;\n  box-shadow: var(--cd-shadow-composer) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] > [data-composer-rows]::before {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.11) !important;\n  box-shadow: var(--cd-shadow-composer) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body]:not([data-cd-comp-mode=\"pill\"]):focus-within,\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"]:focus-within > [data-composer-rows]::before {\n  border-color: rgba(26, 25, 24, 0.16) !important;\n  box-shadow: 0 2px 12px rgba(26, 25, 24, 0.06), 0 1px 2px rgba(26, 25, 24, 0.04) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body]:not([data-cd-comp-mode=\"pill\"])[data-cd-drag-over=\"1\"],\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"][data-cd-drag-over=\"1\"] > [data-composer-rows]::before {\n  border-color: #076BD9 !important;\n  box-shadow: inset 0 0 0 1px #076BD9, inset 0 0 20px -2px rgba(0, 102, 204, 0.14), 0 6px 20px rgba(26, 25, 24, 0.10) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer:disabled,\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-disabled=\"true\"],\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-busy=\"true\"],\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label=\"Send\"]:disabled,\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label=\"Send\"][aria-disabled=\"true\"],\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label=\"发送\"]:disabled,\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label=\"发送\"][aria-disabled=\"true\"],\nhtml[data-theme=\"light\"] [data-composer-rows] button.bg-composer-primary:disabled,\nhtml[data-theme=\"light\"] [data-composer-rows] button.bg-composer-primary[aria-disabled=\"true\"] {\n  background-color: #EAE7DF !important;\n  color: #9E998E !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer:disabled:hover,\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-disabled=\"true\"]:hover,\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-busy=\"true\"]:hover {\n  background-color: #EAE7DF !important;\n  color: #9E998E !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-busy=\"true\"],\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-sending=\"1\"] button.size-token-button-composer {\n  background-color: #EAE7DF !important;\n  color: #1D1D1F !important;\n  border: 1px solid rgba(26, 25, 24, 0.12) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-busy=\"true\"]::after,\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-sending=\"1\"] button.size-token-button-composer::after,\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-label=\"Stop\"]::after,\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-label=\"停止\"]::after,\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-label*=\"stop\" i]::after,\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer.bg-neutral-solid::after,\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label=\"Stop\"]::after,\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label=\"停止\"]::after,\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label*=\"stop\" i]::after,\nhtml[data-theme=\"light\"] [data-composer-rows] button.bg-neutral-solid::after {\n  background-color: #DC3C3D !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-label=\"Stop\"],\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-label=\"停止\"],\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer[aria-label*=\"stop\" i],\nhtml[data-theme=\"light\"] [data-composer-body] button.size-token-button-composer.bg-neutral-solid,\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label=\"Stop\"],\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label=\"停止\"],\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label*=\"stop\" i],\nhtml[data-theme=\"light\"] [data-composer-rows] button.bg-neutral-solid {\n  background-color: #EAE7DF !important;\n  color: #1D1D1F !important;\n  border: 1px solid rgba(26, 25, 24, 0.12) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label=\"Stop\"]:not(:disabled):hover,\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label=\"停止\"]:not(:disabled):hover,\nhtml[data-theme=\"light\"] [data-composer-body] button[aria-label*=\"stop\" i]:not(:disabled):hover,\nhtml[data-theme=\"light\"] [data-composer-rows] button.bg-neutral-solid:not(:disabled):hover {\n  background-color: #DFDBD0 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body] button[data-dictation-button]:hover {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-user-message-bubble=\"true\"] {\n  border: 0 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-user-message-bubble=\"true\"][data-cd-um-folded=\"1\"] [data-cd-um-body=\"1\"]::after {\n  background: linear-gradient(to bottom, rgba(240, 238, 231, 0) 0%, #E6F1FF 100%) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-um-fold-btn { color: #5B6270 !important; }\nhtml[data-theme=\"light\"] .cd-um-fold-btn:hover {\n  background-color: rgba(20, 20, 19, 0.06) !important;\n  color: #191918 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-doc-card {\n  background-color: #F5F7FA !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-doc-prev {\n  background-color: #FFFFFF !important;\n  color: #524F49 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-doc-ic {\n  background-color: rgba(0, 102, 204, 0.12) !important;\n  color: #0058B7 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-doc-btn {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.12) !important;\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-doc-btn:hover {\n  background-color: #E9EEF7 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-doc-btn[data-cd-copied=\"1\"] {\n  background-color: rgba(46, 125, 74, 0.10) !important;\n  border-color: rgba(46, 125, 74, 0.34) !important;\n  color: #2E7D4A !important;\n}\n\nhtml[data-theme=\"light\"] [data-cd-exp-rail=\"1\"] {\n  border-left-color: #DFE2E9 !important;\n}\n\nhtml[data-theme=\"light\"] [data-turn-disclosure-button]:hover {\n  background-color: rgba(26, 25, 24, 0.05) !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"switch\"] {\n  background-color: #D5CFC3 !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"switch\"][aria-checked=\"true\"],\nhtml[data-theme=\"light\"] [role=\"switch\"][data-state=\"checked\"] {\n  background-color: #076BD9 !important;\n  border-color: transparent !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"switch\"][aria-checked=\"true\"]:hover,\nhtml[data-theme=\"light\"] [role=\"switch\"][data-state=\"checked\"]:hover {\n  background-color: #0058B7 !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-settings-panel-slug],\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-sidebar-cycle-item],\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel a[data-sidebar-cycle-item] {\n  color: #3D3B37 !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-settings-panel-slug]:hover,\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-sidebar-cycle-item]:hover,\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel a[data-sidebar-cycle-item]:hover {\n  background-color: #E9EEF7 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-settings-panel-slug][aria-current=\"page\"],\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-sidebar-cycle-item][aria-current=\"page\"],\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel a[data-sidebar-cycle-item][aria-current=\"page\"] {\n  background-color: #DDEAFF !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel .border-primary-outline {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.11) !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel .border-primary-outline:focus-within {\n  border-color: rgba(26, 25, 24, 0.24) !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel],\nhtml[data-theme=\"light\"] [data-settings-panel] > div {\n  background-color: #FFFFFF !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] .overflow-y-auto::-webkit-scrollbar-thumb {\n  background-color: rgba(26, 25, 24, 0.16);\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] header h1,\nhtml[data-theme=\"light\"] [data-settings-panel] h1.heading-lg {\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] header .text-secondary {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:first-child .font-medium,\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:first-child h2 {\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:nth-child(2) {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.085) !important;\n  box-shadow: 0 1px 2px rgba(26, 25, 24, 0.03) !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:nth-child(2) > div,\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:nth-child(2) > div::after {\n  border-color: rgba(26, 25, 24, 0.075) !important;\n  background-color: rgba(26, 25, 24, 0.075) !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:nth-child(2) > div {\n  background-color: transparent !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:nth-child(2) > div.border,\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:nth-child(2) > div.ring-1,\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:nth-child(2) > div[class*=\"ring-\"] {\n  border-color: transparent !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n  --tw-ring-offset-shadow: 0 0 #0000 !important;\n  border-radius: 0 !important;\n  padding-inline: 0 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section .text-default,\nhtml[data-theme=\"light\"] [data-settings-panel] section label {\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section .text-secondary,\nhtml[data-theme=\"light\"] [data-settings-panel] section .text-tertiary,\nhtml[data-theme=\"light\"] [data-settings-panel] section p {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section a[href],\nhtml[data-theme=\"light\"] [data-settings-panel] a[class*=\"text-link\"],\nhtml[data-theme=\"light\"] [data-app-shell-frame] a[class*=\"text-link-primary\"] {\n  color: #0058B7 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section a[href]:hover,\nhtml[data-theme=\"light\"] [data-settings-panel] a[class*=\"text-link\"]:hover,\nhtml[data-theme=\"light\"] [data-app-shell-frame] a[class*=\"text-link-primary\"]:hover {\n  color: #004EAE !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section button:not([role=\"switch\"]):not([role=\"radio\"]):not([data-settings-close]):not([aria-label*=\"Close\" i]):not([aria-label*=\"关闭\"]):not([aria-label*=\"閉じる\"]):not([aria-label*=\"닫기\"]):not(.underline):not(.inline):not([data-variant=\"link\"]),\nhtml[data-theme=\"light\"] [data-settings-panel] button[aria-haspopup],\nhtml[data-theme=\"light\"] [data-settings-panel] button[role=\"combobox\"],\nhtml[data-theme=\"light\"] [data-settings-panel] button[data-variant=\"outline\"],\nhtml[data-theme=\"light\"] [data-settings-panel] button[data-variant=\"secondary\"] {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.12) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section button:not([role=\"switch\"]):not([role=\"radio\"]):not([data-settings-close]):not([aria-label*=\"Close\" i]):not([aria-label*=\"关闭\"]):not([aria-label*=\"閉じる\"]):not([aria-label*=\"닫기\"]):not(.underline):not(.inline):not([data-variant=\"link\"]):hover,\nhtml[data-theme=\"light\"] [data-settings-panel] button[aria-haspopup]:hover,\nhtml[data-theme=\"light\"] [data-settings-panel] button[role=\"combobox\"]:hover,\nhtml[data-theme=\"light\"] [data-settings-panel] button[data-variant=\"outline\"]:hover,\nhtml[data-theme=\"light\"] [data-settings-panel] button[data-variant=\"secondary\"]:hover {\n  background-color: #EFECE5 !important;\n  border-color: rgba(26, 25, 24, 0.20) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] input[type=\"text\"],\nhtml[data-theme=\"light\"] [data-settings-panel] input[type=\"search\"],\nhtml[data-theme=\"light\"] [data-settings-panel] textarea {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.12) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] input[type=\"text\"]:focus,\nhtml[data-theme=\"light\"] [data-settings-panel] input[type=\"search\"]:focus,\nhtml[data-theme=\"light\"] [data-settings-panel] textarea:focus {\n  border-color: rgba(26, 25, 24, 0.28) !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:nth-child(2) > textarea,\nhtml[data-theme=\"light\"] [data-settings-panel] section > div:nth-child(2) > div > textarea {\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] [role=\"radio\"],\nhtml[data-theme=\"light\"] .settings-dialog [role=\"radio\"] {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] [role=\"radio\"][aria-checked=\"true\"],\nhtml[data-theme=\"light\"] [data-settings-panel] [role=\"radio\"][data-state=\"checked\"],\nhtml[data-theme=\"light\"] .settings-dialog [role=\"radio\"][aria-checked=\"true\"],\nhtml[data-theme=\"light\"] .settings-dialog [role=\"radio\"][data-state=\"checked\"] {\n  border-color: #076BD9 !important;\n  background-color: rgba(0, 102, 204, 0.08) !important;\n}\n\nhtml[data-theme=\"light\"] [data-panel-resize-handle-id]:hover,\nhtml[data-theme=\"light\"] [data-panel-resize-handle-id][data-resize-handle-active] {\n  background-color: #B5AFA4 !important;\n}\n\nhtml[data-theme=\"light\"] .settings-dialog,\nhtml[data-theme=\"light\"] .Modal-jjEbVG,\nhtml[data-theme=\"light\"] .codex-dialog,\nhtml[data-theme=\"light\"] [role=\"dialog\"],\nhtml[data-theme=\"light\"] .command-menu-dialog [cmdk-root],\nhtml[data-theme=\"light\"] .unified-search-dialog [cmdk-root] {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .command-menu-dialog[role=\"dialog\"] [cmdk-root],\nhtml[data-theme=\"light\"] .command-menu-dialog[role=\"dialog\"] [data-cmdk-root],\nhtml[data-theme=\"light\"] .unified-search-dialog[role=\"dialog\"] [cmdk-root],\nhtml[data-theme=\"light\"] .unified-search-dialog[role=\"dialog\"] [data-cmdk-root] {\n  background-color: transparent !important;\n  border-color: transparent !important;\n}\n\nhtml[data-theme=\"light\"] .unified-search-dialog [cmdk-item][data-selected=\"true\"],\nhtml[data-theme=\"light\"] .unified-search-dialog [cmdk-item][aria-selected=\"true\"],\nhtml[data-theme=\"light\"] .command-menu-dialog [cmdk-item][data-selected=\"true\"],\nhtml[data-theme=\"light\"] .command-menu-dialog [cmdk-item][aria-selected=\"true\"] {\n  background-color: #EFECE5 !important;\n  border-radius: 8px !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] .unified-search-dialog [role=\"tab\"][aria-selected=\"true\"],\nhtml[data-theme=\"light\"] .command-menu-dialog [role=\"tab\"][aria-selected=\"true\"],\nhtml[data-theme=\"light\"] .unified-search-dialog footer button[aria-selected=\"true\"],\nhtml[data-theme=\"light\"] .unified-search-dialog button[aria-selected=\"true\"] {\n  background-color: #E9EEF7 !important;\n  border-radius: 8px !important;\n  color: #161923 !important;\n  font-weight: 500 !important;\n}\n\nhtml[data-theme=\"light\"] .unified-search-dialog [role=\"tab\"]:not([aria-selected=\"true\"]):hover,\nhtml[data-theme=\"light\"] .unified-search-dialog button:not([aria-selected=\"true\"]):hover {\n  background-color: rgba(26, 25, 24, 0.05) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .settings-dialog-nav-list button[aria-selected=\"true\"],\nhtml[data-theme=\"light\"] .settings-dialog-nav-list button[data-active=\"true\"],\nhtml[data-theme=\"light\"] .settings-dialog-nav-list button[aria-current=\"page\"] {\n  background-color: #DDEAFF !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog-overlay,\nhtml[data-theme=\"light\"] .settings-dialog-backdrop,\nhtml[data-theme=\"light\"] .ModalBackdrop-pe1l3v,\nhtml[data-theme=\"light\"] [data-state=\"open\"][data-radix-dialog-overlay] {\n  background-color: rgba(26, 25, 24, 0.36) !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] .SegmentedControl-QpvYX9,\nhtml[data-theme=\"light\"] .codex-dialog .SegmentedControl-QpvYX9 {\n  background-color: #EEF0F4 !important;\n  border: 1px solid rgba(26, 25, 24, 0.07) !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] .SegmentedControlThumb-q65vDK,\nhtml[data-theme=\"light\"] .codex-dialog .SegmentedControlThumb-q65vDK {\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(26, 25, 24, 0.07) !important;\n  box-shadow: 0 1px 3px rgba(26, 25, 24, 0.10) !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] .SegmentedControlOption-y4aI7a,\nhtml[data-theme=\"light\"] .codex-dialog .SegmentedControlOption-y4aI7a {\n  color: #5E5A53 !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] .SegmentedControlOption-y4aI7a[data-state=\"on\"],\nhtml[data-theme=\"light\"] [role=\"dialog\"] .SegmentedControlOption-y4aI7a[aria-checked=\"true\"],\nhtml[data-theme=\"light\"] .codex-dialog .SegmentedControlOption-y4aI7a[data-state=\"on\"],\nhtml[data-theme=\"light\"] .codex-dialog .SegmentedControlOption-y4aI7a[aria-checked=\"true\"] {\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] .SegmentedControlOption-y4aI7a:hover,\nhtml[data-theme=\"light\"] .codex-dialog .SegmentedControlOption-y4aI7a:hover {\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] input:not([type=\"hidden\"]):not([type=\"checkbox\"]):not([type=\"radio\"]):not([cmdk-input]):not(.bg-transparent),\nhtml[data-theme=\"light\"] [role=\"dialog\"] textarea,\nhtml[data-theme=\"light\"] .codex-dialog input:not([type=\"hidden\"]):not([type=\"checkbox\"]):not([type=\"radio\"]):not([cmdk-input]):not(.bg-transparent),\nhtml[data-theme=\"light\"] .codex-dialog textarea {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.14) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] input:not([type=\"hidden\"]):not([type=\"checkbox\"]):not([type=\"radio\"]):not([cmdk-input]):not(.bg-transparent):focus,\nhtml[data-theme=\"light\"] [role=\"dialog\"] textarea:focus,\nhtml[data-theme=\"light\"] .codex-dialog input:not([type=\"hidden\"]):not([type=\"checkbox\"]):not([type=\"radio\"]):not([cmdk-input]):not(.bg-transparent):focus,\nhtml[data-theme=\"light\"] .codex-dialog textarea:focus {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.34) !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] input.bg-transparent,\nhtml[data-theme=\"light\"] .codex-dialog input.bg-transparent {\n  background-color: transparent !important;\n  border: 0 !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] input::placeholder,\nhtml[data-theme=\"light\"] [role=\"dialog\"] textarea::placeholder,\nhtml[data-theme=\"light\"] .codex-dialog input::placeholder,\nhtml[data-theme=\"light\"] .codex-dialog textarea::placeholder {\n  color: #948F86 !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog form > header h2,\nhtml[data-theme=\"light\"] [role=\"dialog\"] > div > form > header h2 {\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog form label,\nhtml[data-theme=\"light\"] .codex-dialog form .section-zmz5Xf span.font-medium {\n  color: #33312E !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .bg-primary-soft.border-default.rounded-xl,\nhtml[data-theme=\"light\"] [role=\"dialog\"] .bg-primary-soft.border-default.rounded-xl {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.14) !important;\n  box-shadow: none !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .bg-primary-soft.border-default.rounded-xl:focus-within,\nhtml[data-theme=\"light\"] [role=\"dialog\"] .bg-primary-soft.border-default.rounded-xl:focus-within {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.34) !important;\n  box-shadow: none !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .bg-primary-soft.border-default.rounded-xl > button.border-e-border,\nhtml[data-theme=\"light\"] [role=\"dialog\"] .bg-primary-soft.border-default.rounded-xl > button.border-e-border {\n  border-right-color: rgba(26, 25, 24, 0.09) !important;\n  color: #5E5A53 !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .bg-primary-soft.border-default.rounded-xl > button.border-e-border:hover,\nhtml[data-theme=\"light\"] [role=\"dialog\"] .bg-primary-soft.border-default.rounded-xl > button.border-e-border:hover {\n  background-color: rgba(26, 25, 24, 0.05) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .text-codex-icon,\nhtml[data-theme=\"light\"] [role=\"dialog\"] .text-codex-icon {\n  color: #5E5A53 !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .bg-primary-soft.border-default.rounded-lg,\nhtml[data-theme=\"light\"] [role=\"dialog\"] .bg-primary-soft.border-default.rounded-lg {\n  background-color: #F6F4EF !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .section-zmz5Xf button[aria-label=\"Project device\"] {\n  color: #635F57 !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .section-zmz5Xf button[aria-label=\"Project device\"]:hover {\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .section-zmz5Xf button[aria-label=\"Project device\"] svg {\n  color: #78736A !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .section-zmz5Xf button.rounded-full,\nhtml[data-theme=\"light\"] [role=\"dialog\"] button.rounded-full.bg-text\\/5 {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.14) !important;\n  color: #1D1D1F !important;\n  box-shadow: 0 1px 2px rgba(26, 25, 24, 0.04) !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog .section-zmz5Xf button.rounded-full:hover,\nhtml[data-theme=\"light\"] [role=\"dialog\"] button.rounded-full.bg-text\\/5:hover {\n  background-color: #EFECE5 !important;\n  border-color: rgba(26, 25, 24, 0.22) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog aside.bg-background-secondary-soft-alpha,\nhtml[data-theme=\"light\"] [role=\"dialog\"] aside.bg-background-secondary-soft-alpha {\n  background-color: #F6F4EF !important;\n  border-color: rgba(26, 25, 24, 0.08) !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog aside.bg-background-secondary-soft-alpha svg,\nhtml[data-theme=\"light\"] [role=\"dialog\"] aside.bg-background-secondary-soft-alpha svg {\n  color: #78736A !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog aside.bg-background-secondary-soft-alpha p,\nhtml[data-theme=\"light\"] [role=\"dialog\"] aside.bg-background-secondary-soft-alpha p {\n  color: #635F57 !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog form > footer {\n  border-top-color: rgba(26, 25, 24, 0.08) !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog form > footer button.rounded-button-action {\n  color: #57534C !important;\n}\n\nhtml[data-theme=\"light\"] .codex-dialog form > footer button.rounded-button-action:hover,\nhtml[data-theme=\"light\"] .codex-dialog form > footer button.rounded-button-action[data-state=\"open\"] {\n  background-color: rgba(26, 25, 24, 0.05) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] th,\nhtml[data-theme=\"light\"] [role=\"dialog\"] td,\nhtml[data-theme=\"light\"] .codex-dialog th,\nhtml[data-theme=\"light\"] .codex-dialog td {\n  border-color: rgba(26, 25, 24, 0.09) !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] button.border-default:not(.bg-primary-solid):not(.SegmentedControlOption-y4aI7a),\nhtml[data-theme=\"light\"] .codex-dialog button.border-default:not(.bg-primary-solid):not(.SegmentedControlOption-y4aI7a) {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.14) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] button.border-default:not(.bg-primary-solid):not(.SegmentedControlOption-y4aI7a):hover,\nhtml[data-theme=\"light\"] .codex-dialog button.border-default:not(.bg-primary-solid):not(.SegmentedControlOption-y4aI7a):hover {\n  background-color: #EFECE5 !important;\n  border-color: rgba(26, 25, 24, 0.22) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] button.bg-primary-solid,\nhtml[data-theme=\"light\"] .codex-dialog button.bg-primary-solid {\n  background-color: #0E0F13 !important;\n  border-color: transparent !important;\n  color: #FFFFFF !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] button.bg-primary-solid:not(:disabled):not([aria-disabled=\"true\"]):hover,\nhtml[data-theme=\"light\"] .codex-dialog button.bg-primary-solid:not(:disabled):not([aria-disabled=\"true\"]):hover {\n  background-color: #414654 !important;\n  color: #FFFFFF !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] button.bg-primary-solid:disabled,\nhtml[data-theme=\"light\"] [role=\"dialog\"] button.bg-primary-solid[aria-disabled=\"true\"],\nhtml[data-theme=\"light\"] .codex-dialog button.bg-primary-solid:disabled,\nhtml[data-theme=\"light\"] .codex-dialog button.bg-primary-solid[aria-disabled=\"true\"] {\n  background-color: #ECE8E0 !important;\n  border-color: rgba(26, 25, 24, 0.08) !important;\n  color: #9A948A !important;\n  opacity: 1 !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] button[aria-label*=\"Close\" i],\nhtml[data-theme=\"light\"] .codex-dialog button[aria-label*=\"Close\" i],\nhtml[data-theme=\"light\"] .codex-dialog > button.absolute.top-4.right-4,\nhtml[data-theme=\"light\"] [role=\"dialog\"] > button.absolute.top-4.right-4 {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"dialog\"] button[aria-label*=\"Close\" i]:hover,\nhtml[data-theme=\"light\"] .codex-dialog button[aria-label*=\"Close\" i]:hover,\nhtml[data-theme=\"light\"] .codex-dialog > button.absolute.top-4.right-4:hover,\nhtml[data-theme=\"light\"] [role=\"dialog\"] > button.absolute.top-4.right-4:hover {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-cd-sb-footer=\"1\"] {\n  background-color: #F5F5F7 !important;\n  border-top-color: rgba(26, 25, 24, 0.085) !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-action-sidebar-section-toggle],\nhtml[data-theme=\"light\"] [data-app-action-sidebar-section-heading] > div > button,\nhtml[data-theme=\"light\"] .app-shell-left-panel button[data-variant=\"outline\"][data-block] {\n  color: #5E5A53 !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-action-sidebar-section-toggle]:hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-section-heading] > div > button:hover,\nhtml[data-theme=\"light\"] .app-shell-left-panel button[data-variant=\"outline\"][data-block]:hover {\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row] button:not([data-thread-title-trigger]):hover,\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id] button:not([data-thread-title-trigger]):hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row] button[aria-label=\"Pin chat\"]:hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row] button[aria-label=\"Archive chat\"]:hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row] button[aria-label*=\"Pin\" i]:hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row] button[aria-label*=\"Archive\" i]:hover,\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id] button[data-size=\"3xs\"]:hover,\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id] button[aria-label*=\"Pin\" i]:hover,\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id] button[aria-label*=\"Archive\" i]:hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-project-row] button[data-uniform]:hover,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-project-row] button[data-size=\"3xs\"]:hover,\nhtml[data-theme=\"light\"] .app-shell-left-panel [data-sidebar-nav-list] .hoverActions-JZ2s9O button[data-uniform]:hover,\nhtml[data-theme=\"light\"] .app-shell-left-panel [data-sidebar-nav-list] button[data-uniform][data-size=\"3xs\"]:not([data-thread-title-trigger]):hover {\n  background-color: rgba(26, 25, 24, 0.08) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] .PortalBoundary-TFj9W2 {\n  color-scheme: light !important;\n}\n\nhtml[data-theme=\"light\"] [data-radix-popper-content-wrapper] > [data-radix-menu-content],\nhtml[data-theme=\"light\"] [data-radix-popper-content-wrapper] > .ModelPickerDropdownContent-BBm8p1,\nhtml[data-theme=\"light\"] .ModelPickerDropdownContent-BBm8p1 {\n  --model-picker-background: #FFFFFF !important;\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .Menu-FcZccz,\nhtml[data-theme=\"light\"] .ViewTrack-MubBQo,\nhtml[data-theme=\"light\"] .ViewPanel-7FY74b,\nhtml[data-theme=\"light\"] .ModelListMotion-iyH7rX,\nhtml[data-theme=\"light\"] .ModelList-I4a0SH {\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml[data-theme=\"light\"] [data-radix-menu-content] [role=\"menuitem\"] {\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .Menu-FcZccz {\n  --model-picker-highlight-color: #0058B7 !important;\n}\n\nhtml[data-theme=\"light\"] .ResetToDefault-niy99b:not([data-disabled]):hover .ResetToDefaultContent-WfiETy,\nhtml[data-theme=\"light\"] .ResetToDefault-niy99b[data-highlighted] .ResetToDefaultContent-WfiETy,\nhtml[data-theme=\"light\"] .FastModeToggle-qGLhyE:not([data-disabled]):hover .FastModeToggleContent-oM5Eti,\nhtml[data-theme=\"light\"] .FastModeToggle-qGLhyE[data-highlighted] .FastModeToggleContent-oM5Eti,\nhtml[data-theme=\"light\"] .ViewToggle-pjFOrG:not([data-disabled]):hover .ViewToggleContent-W0th2p,\nhtml[data-theme=\"light\"] .ViewToggle-pjFOrG[data-highlighted] .ViewToggleContent-W0th2p {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n}\n\nhtml[data-theme=\"light\"] .FastModeToggle-qGLhyE[aria-checked=\"true\"] {\n  color: #076BD9 !important;\n}\n\nhtml[data-theme=\"light\"] .HeaderShortcuts-bZb9rG[data-orbit=\"true\"] {\n  --shortcut-active-color: #A65E18 !important;\n}\n\nhtml[data-theme=\"light\"] .Track-eoFI82 {\n  background: rgba(26, 25, 24, 0.10) !important;\n  box-shadow: inset 0 0 0 1px rgba(26, 25, 24, 0.08) !important;\n}\n\nhtml[data-theme=\"light\"] .Range-CJS9gM {\n  background-color: #076BD9 !important;\n  background-image: none !important;\n}\n\nhtml[data-theme=\"light\"] .Root-MhaajB[data-fast-mode=\"true\"] .Range-CJS9gM {\n  background-color: #0058B7 !important;\n  background-image: linear-gradient(90deg, #A94B2B 0%, #D46C49 100%) !important;\n}\n\nhtml[data-theme=\"light\"] .Root-MhaajB[data-orbit=\"true\"] .Range-CJS9gM {\n  background-color: #0058B7 !important;\n  background-image: linear-gradient(90deg, #A94B2B 0%, #076BD9 52%, #C97D2E 100%) !important;\n}\n\nhtml[data-theme=\"light\"] .Fill-cLAqBM {\n  background: linear-gradient(90deg, #A94B2B 0%, #076BD9 55%, #C97D2E 100%) !important;\n}\n\nhtml[data-theme=\"light\"] .TintedMask-okl5cz::before {\n  background: linear-gradient(90deg, #913F24 0% 20%, #D68A3E 43%, #0058B7 65% 84%, #D68A3E 100%) !important;\n}\n\nhtml[data-theme=\"light\"] .Thumb-hwJ5wX {\n  background: #FFFFFF !important;\n  border: 1px solid rgba(26, 25, 24, 0.18) !important;\n  box-shadow: 0 2px 6px rgba(26, 25, 24, 0.16) !important;\n}\n\nhtml[data-theme=\"light\"] .ViewToggleEffortLabel-mpNoee[data-accent=\"true\"] {\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .ViewToggleEffortLabel-mpNoee[data-maximum=\"true\"],\nhtml[data-theme=\"light\"] .ViewToggleEffortLabel-mpNoee[data-merged-highlight=\"true\"],\nhtml[data-theme=\"light\"] .ModelPickerTriggerEffortText-A0zjPh[data-reasoning-effort=\"ultra\"],\nhtml[data-theme=\"light\"] .FittedEffortLabel-_xAEL7[data-reasoning-effort=\"ultra\"],\nhtml[data-theme=\"light\"] .FittedEffort-azuwm7[data-reasoning-effort=\"ultra\"],\nhtml[data-theme=\"light\"] .LockedEffort-LmKfv6[data-reasoning-effort=\"ultra\"] {\n  color: #0058B7 !important;\n}\n\nhtml[data-theme=\"light\"] .ViewToggleEffortLabel-mpNoee[data-orbit=\"true\"],\nhtml[data-theme=\"light\"] .ModelPickerTriggerEffortText-A0zjPh[data-reasoning-effort=\"persistent\"],\nhtml[data-theme=\"light\"] .FittedEffortLabel-_xAEL7[data-reasoning-effort=\"persistent\"],\nhtml[data-theme=\"light\"] .FittedEffort-azuwm7[data-reasoning-effort=\"persistent\"],\nhtml[data-theme=\"light\"] .LockedEffort-LmKfv6[data-reasoning-effort=\"persistent\"] {\n  color: #A65E18 !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"menu\"] [role=\"menuitem\"]:not(.ViewToggle-pjFOrG):not(.FastModeToggle-qGLhyE):not(.ResetToDefault-niy99b):not(.SliderKeyboardControl-wao2b_)[data-highlighted],\nhtml[data-theme=\"light\"] [role=\"menu\"] [role=\"menuitem\"]:not(.ViewToggle-pjFOrG):not(.FastModeToggle-qGLhyE):not(.ResetToDefault-niy99b):not(.SliderKeyboardControl-wao2b_):hover,\nhtml[data-theme=\"light\"] [role=\"listbox\"] [role=\"option\"][data-highlighted],\nhtml[data-theme=\"light\"] [role=\"listbox\"] [role=\"option\"]:hover {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [role=\"tooltip\"],\nhtml[data-theme=\"light\"] .Tooltip-sLfqIo,\nhtml[data-theme=\"light\"] [data-radix-tooltip-content] {\n  background-color: #262523 !important;\n  color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.18) !important;\n  box-shadow: 0 6px 18px rgba(26, 25, 24, 0.18) !important;\n}\n\nhtml[data-theme=\"light\"] [data-summary-panel-variant=\"summary\"],\nhtml[data-theme=\"light\"] [data-summary-panel-variant=\"summary\"] section,\nhtml[data-theme=\"light\"] [data-summary-panel-variant=\"summary\"] article,\nhtml[data-theme=\"light\"] [data-composer-request-card],\nhtml[data-theme=\"light\"] [data-turn-transcript] [data-plan-card],\nhtml[data-theme=\"light\"] [data-turn-transcript] [data-task-card],\nhtml[data-theme=\"light\"] [data-turn-transcript] .rounded-xl.border,\nhtml[data-theme=\"light\"] [data-turn-transcript] .rounded-2xl.border,\nhtml[data-theme=\"light\"] .feedCard-Ap_y6q {\n  background-color: #F5F7FA !important;\n  border-color: rgba(26, 25, 24, 0.09) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-summary-panel-variant=\"summary\"] header,\nhtml[data-theme=\"light\"] [data-summary-panel-variant=\"summary\"] header::before {\n  background-color: #F5F5F7 !important;\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-paste-doc-tile {\n  background-color: #F2EFE9 !important;\n  border-color: rgba(26, 25, 24, 0.09) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-paste-doc-tile:hover {\n  background-color: #EAE6DD !important;\n  border-color: rgba(26, 25, 24, 0.17) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-paste-tile-badge {\n  background-color: rgba(0, 102, 204, 0.12) !important;\n  color: #0058B7 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-paste-tile-name { color: #1D1D1F !important; }\nhtml[data-theme=\"light\"] .cd-paste-tile-body > span { color: #524F49 !important; }\n\nhtml[data-theme=\"light\"] .cd-paste-tile-rm {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.12) !important;\n  color: #524F49 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-paste-tile-rm:hover {\n  background-color: #E9EEF7 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-modal-backdrop {\n  background-color: rgba(26, 25, 24, 0.34) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-modal {\n  background-color: #FFFFFF !important;\n  border-color: #DFE2E9 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-modal-pre {\n  background-color: #F4F2EC !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-modal-btn {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.12) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-modal-btn:hover {\n  background-color: #E9EEF7 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-modal-btn-primary {\n  background-color: #076BD9 !important;\n  border-color: transparent !important;\n  color: #FFFFFF !important;\n}\n\nhtml[data-theme=\"light\"] .cd-txt-modal-btn-primary:hover {\n  background-color: #0058B7 !important;\n}\n\nhtml[data-theme=\"light\"] .app-shell-left-panel button[aria-label=\"Activity view\"][aria-pressed=\"true\"],\nhtml[data-theme=\"light\"] .app-shell-left-panel button[data-color=\"info\"][data-variant=\"soft\"][aria-pressed=\"true\"] {\n  background-color: #DDEAFF !important;\n  color: #161923 !important;\n  --button-background-color: #DDEAFF !important;\n  --button-background-color-hover: #DDD8CE !important;\n  --button-text-color: #161923 !important;\n  --button-text-color-hover: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] .app-shell-left-panel button[aria-label=\"Activity view\"][aria-pressed=\"true\"]::before,\nhtml[data-theme=\"light\"] .app-shell-left-panel button[data-color=\"info\"][data-variant=\"soft\"][aria-pressed=\"true\"]::before {\n  background-color: #DDEAFF !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n}\n\nhtml[data-theme=\"light\"] .app-shell-left-panel button[aria-label=\"Usage\"],\nhtml[data-theme=\"light\"] [data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"]) {\n  --color-usage-meter-track: rgba(26, 25, 24, 0.14);\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .app-shell-left-panel button[aria-label=\"Usage\"]:hover,\nhtml[data-theme=\"light\"] .app-shell-left-panel button[aria-label=\"Usage\"][data-state=\"open\"],\nhtml[data-theme=\"light\"] [data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"]):hover,\nhtml[data-theme=\"light\"] [data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"])[data-state=\"open\"] {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] .app-shell-left-panel button[aria-label=\"Usage\"] .symbol-mijoZZ,\nhtml[data-theme=\"light\"] [data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"]) .symbol-mijoZZ {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] .app-shell-left-panel button[aria-label=\"Usage\"]:hover .symbol-mijoZZ,\nhtml[data-theme=\"light\"] .app-shell-left-panel button[aria-label=\"Usage\"][data-state=\"open\"] .symbol-mijoZZ,\nhtml[data-theme=\"light\"] [data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"]):hover .symbol-mijoZZ,\nhtml[data-theme=\"light\"] [data-cd-sb-footer=\"1\"] button:not([aria-haspopup=\"menu\"]):not([data-variant=\"outline\"])[data-state=\"open\"] .symbol-mijoZZ {\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .compactRows-Ivn7on {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .compactRows-Ivn7on .structuredTitle-bVT8Ix {\n  border-bottom-color: rgba(26, 25, 24, 0.08) !important;\n}\n\nhtml[data-theme=\"light\"] .compactRows-Ivn7on .titleText-cCLEZv {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] .compactRows-Ivn7on button[data-variant=\"outline\"],\nhtml[data-theme=\"light\"] .compactRows-Ivn7on button.border {\n  background-color: #F5F7FA !important;\n  border-color: rgba(26, 25, 24, 0.10) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .compactRows-Ivn7on button[data-variant=\"outline\"]:hover,\nhtml[data-theme=\"light\"] .compactRows-Ivn7on button.border:hover {\n  background-color: #E9EEF7 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-cd-status-row=\"1\"] .cd-shimmer-text,\nhtml[data-theme=\"light\"] .cd-instant-row .cd-shimmer-text {\n  background-image: linear-gradient(\n    115deg,\n    #6E6B64 0%,\n    #6E6B64 34%,\n    #58554F 40.5%,\n    #35332E 45.5%,\n    #191918 50%,\n    #35332E 54.5%,\n    #58554F 59.5%,\n    #6E6B64 66%,\n    #6E6B64 100%\n  ) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-new-divider .cd-new-line {\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='6' viewBox='0 0 12 6'%3E%3Cpath d='M0 3 Q3 0.5 6 3 T12 3' fill='none' stroke='%23C6613F' stroke-opacity='0.38' stroke-width='1.1' stroke-linecap='round'/%3E%3C/svg%3E\") !important;\n}\n\nhtml[data-theme=\"light\"] .cd-new-divider .cd-new-label {\n  color: #86827A !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-scroll-footer] button[aria-label=\"Scroll to bottom\"],\nhtml[data-theme=\"light\"] [data-thread-scroll-footer] button[aria-label*=\"bottom\" i],\nhtml[data-theme=\"light\"] [data-thread-scroll-footer] button[aria-label*=\"底部\"],\nhtml[data-theme=\"light\"] [data-thread-scroll-footer] button[aria-label*=\"最下部\"],\nhtml[data-theme=\"light\"] [data-thread-scroll-footer] button[aria-label*=\"맨 아래\"] {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.12) !important;\n  color: #1D1D1F !important;\n  box-shadow: 0 2px 8px rgba(26, 25, 24, 0.08), 0 1px 2px rgba(26, 25, 24, 0.04) !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-scroll-footer] button[aria-label=\"Scroll to bottom\"]:hover,\nhtml[data-theme=\"light\"] [data-thread-scroll-footer] button[aria-label*=\"bottom\" i]:hover,\nhtml[data-theme=\"light\"] [data-thread-scroll-footer] button[aria-label*=\"底部\"]:hover,\nhtml[data-theme=\"light\"] [data-thread-scroll-footer] button[aria-label*=\"最下部\"]:hover,\nhtml[data-theme=\"light\"] [data-thread-scroll-footer] button[aria-label*=\"맨 아래\"]:hover {\n  background-color: #E9EEF7 !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-radix-popper-content-wrapper] > [data-cd-nav-preview-pop=\"1\"],\nhtml[data-theme=\"light\"] [data-slot=\"popover-content\"][data-cd-nav-preview-pop=\"1\"] {\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(20, 20, 19, 0.10) !important;\n  box-shadow: 0 10px 26px rgba(20, 20, 19, 0.11), 0 2px 6px rgba(20, 20, 19, 0.06) !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-tooltip-preview] {\n  background-color: transparent !important;\n  color: #0E0F13 !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-tooltip-preview] > div:first-child {\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-tooltip-preview] .preview-bnFW62,\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-tooltip-preview] .preview-bnFW62 p {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-tooltip-preview] .preview-bnFW62 strong {\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] nav[aria-label=\"User messages\"] .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-rail-list] .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-floating-navigation-rail-list] .Marker-yc4AoL {\n  background-color: rgba(26, 25, 24, 0.16) !important;\n}\n\nhtml[data-theme=\"light\"] nav[aria-label=\"User messages\"] .Marker-yc4AoL[data-bookmarked],\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-rail-list] .Marker-yc4AoL[data-bookmarked],\nhtml[data-theme=\"light\"] [data-floating-navigation-rail-list] .Marker-yc4AoL[data-bookmarked] {\n  background-color: rgba(26, 25, 24, 0.34) !important;\n}\n\nhtml[data-theme=\"light\"] nav[aria-label=\"User messages\"]:hover .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-rail-list]:hover .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-floating-navigation-rail-list]:hover .Marker-yc4AoL {\n  background-color: rgba(26, 25, 24, 0.36) !important;\n}\n\nhtml[data-theme=\"light\"] nav[aria-label=\"User messages\"] button:hover .Marker-yc4AoL,\nhtml[data-theme=\"light\"] nav[aria-label=\"User messages\"] button[aria-current=\"true\"] .Marker-yc4AoL,\nhtml[data-theme=\"light\"] nav[aria-label=\"User messages\"] button[data-active=\"true\"] .Marker-yc4AoL,\nhtml[data-theme=\"light\"] nav[aria-label=\"User messages\"] button[data-scrub-target] .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-rail-list] button:hover .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-rail-list] button[aria-current=\"true\"] .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-rail-list] button[data-active=\"true\"] .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-thread-user-message-navigation-rail-list] button[data-scrub-target] .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-floating-navigation-rail-list] button:hover .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-floating-navigation-rail-list] button[aria-current=\"true\"] .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-floating-navigation-rail-list] button[data-active=\"true\"] .Marker-yc4AoL,\nhtml[data-theme=\"light\"] [data-floating-navigation-rail-list] button[data-scrub-target] .Marker-yc4AoL {\n  background-color: #076BD9 !important;\n}\n\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row][data-unread=\"true\"]::before,\nhtml[data-theme=\"light\"] [data-unread=\"true\"] .bg-accent-solid,\nhtml[data-theme=\"light\"] .app-shell-left-panel .bg-unread,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row] .bg-unread,\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id] .bg-unread {\n  background-color: #076BD9 !important;\n  box-shadow: 0 0 0 4px rgba(0, 102, 204, 0.16) !important;\n}\n\nhtml[data-theme=\"light\"] .app-shell-left-panel .LoadingIndicator-w0ICuC,\nhtml[data-theme=\"light\"] [data-app-action-sidebar-thread-row] .LoadingIndicator-w0ICuC,\nhtml[data-theme=\"light\"] [data-sidebar-archive-chatgpt-id] .LoadingIndicator-w0ICuC {\n  --cd-ring-track: rgba(24, 24, 24, 0.14);\n  --cd-ring-head: rgba(28, 27, 25, 0.76);\n  --cd-ring-clear: rgba(28, 27, 25, 0);\n}\n\nhtml[data-theme=\"light\"] .ModelPickerTriggerInlineModeIcon-LE39Bb {\n  color: #076BD9 !important;\n}\n\nhtml[data-theme=\"light\"] .BelowComposer-ivtxln .ComposerBannerPortal-Z8AOnR .text-codex-description {\n  color: #8A867D !important;\n}\n\nhtml[data-theme=\"light\"] [data-above-composer-progress-content] .text-chart-blue {\n  color: #076BD9 !important;\n}\n\nhtml[data-theme=\"light\"] [data-above-composer-progress-content] .bg-chart-blue {\n  background-color: #076BD9 !important;\n}\n\nhtml[data-theme=\"light\"] .cd-step-plan-card,\nhtml[data-theme=\"light\"] [data-turn-transcript] [data-plan-card],\nhtml[data-theme=\"light\"] [data-turn-transcript] [data-task-card],\nhtml[data-theme=\"light\"] [data-plan-selection-surface] {\n  background-color: #F5F7FA !important;\n  border-color: rgba(26, 25, 24, 0.085) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-step-plan-row {\n  color: rgba(20, 20, 19, 0.90) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-step-plan-row:hover {\n  background-color: rgba(20, 20, 19, 0.04) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-step-plan-row[data-step-status=\"completed\"] .cd-step-label {\n  color: rgba(20, 20, 19, 0.52) !important;\n  text-decoration-color: rgba(20, 20, 19, 0.30) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-step-plan-row[data-step-status=\"completed\"]:hover .cd-step-label {\n  color: rgba(20, 20, 19, 0.74) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-step-plan-row[data-step-status=\"pending\"] .cd-step-label {\n  color: rgba(20, 20, 19, 0.56) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-step-insert-pill {\n  background-color: rgba(20, 20, 19, 0.08) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] .cd-step-ic-done,\nhtml[data-theme=\"light\"] .cd-step-ic-pending {\n  background-color: rgba(20, 20, 19, 0.36) !important;\n}\n\nhtml[data-theme=\"light\"] .cd-step-spin {\n  --cd-ring-track: rgba(24, 24, 24, 0.16);\n  --cd-ring-head: rgba(25, 25, 24, 0.85);\n  --cd-ring-clear: rgba(25, 25, 24, 0);\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] {\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(20, 20, 19, 0.10) !important;\n  box-shadow: 0 4px 20px rgba(20, 20, 19, 0.065), 0 1px 2px rgba(20, 20, 19, 0.04) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] h2,\nhtml[data-theme=\"light\"] [data-composer-request-card] h3,\nhtml[data-theme=\"light\"] [data-composer-request-card] [data-request-input-heading] {\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"radio\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"option\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"checkbox\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] [data-request-input-option] {\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"radio\"] span,\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"option\"] span,\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"checkbox\"] span,\nhtml[data-theme=\"light\"] [data-composer-request-card] [data-request-input-option] span {\n  color: inherit !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"radio\"]:hover,\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"option\"]:hover,\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"checkbox\"]:hover,\nhtml[data-theme=\"light\"] [data-composer-request-card] [data-request-input-option]:hover {\n  background-color: rgba(20, 20, 19, 0.045) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"radio\"][aria-checked=\"true\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"option\"][aria-selected=\"true\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"checkbox\"][aria-checked=\"true\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] [data-request-input-option][data-selected=\"true\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] [data-request-input-option][aria-checked=\"true\"] {\n  background-color: rgba(20, 20, 19, 0.06) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"radio\"]:active,\nhtml[data-theme=\"light\"] [data-composer-request-card] [role=\"option\"]:active,\nhtml[data-theme=\"light\"] [data-composer-request-card] [data-request-input-option]:active {\n  background-color: rgba(20, 20, 19, 0.085) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] input[type=\"text\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] textarea {\n  background-color: #FFFFFF !important;\n  border-color: #DDD8CE !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] input[type=\"text\"]:focus,\nhtml[data-theme=\"light\"] [data-composer-request-card] textarea:focus {\n  border-color: rgba(26, 25, 24, 0.28) !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] kbd,\nhtml[data-theme=\"light\"] [data-composer-request-card] [data-shortcut-badge] {\n  background-color: rgba(20, 20, 19, 0.055) !important;\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-request-input-dismiss] {\n  color: #78746C !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-request-input-dismiss]:hover {\n  background-color: rgba(20, 20, 19, 0.06) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-variant=\"outline\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-color=\"outline\"] {\n  border-color: rgba(20, 20, 19, 0.14) !important;\n  color: #414654 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-variant=\"outline\"]:hover,\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-color=\"outline\"]:hover {\n  background-color: rgba(20, 20, 19, 0.05) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-variant=\"primary\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-color=\"primary\"],\nhtml[data-theme=\"light\"] [data-composer-request-card] button.bg-primary-solid,\nhtml[data-theme=\"light\"] [data-composer-request-card] button.bg-accent-solid {\n  background-color: #076BD9 !important;\n  color: #FFFFFF !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-variant=\"primary\"]:hover,\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-color=\"primary\"]:hover,\nhtml[data-theme=\"light\"] [data-composer-request-card] button.bg-primary-solid:hover,\nhtml[data-theme=\"light\"] [data-composer-request-card] button.bg-accent-solid:hover {\n  background-color: #4795EE !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-variant=\"primary\"]:active,\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-color=\"primary\"]:active,\nhtml[data-theme=\"light\"] [data-composer-request-card] button.bg-primary-solid:active,\nhtml[data-theme=\"light\"] [data-composer-request-card] button.bg-accent-solid:active {\n  background-color: #B85738 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-variant=\"primary\"]:disabled,\nhtml[data-theme=\"light\"] [data-composer-request-card] button[data-color=\"primary\"]:disabled,\nhtml[data-theme=\"light\"] [data-composer-request-card] button.bg-primary-solid:disabled {\n  background-color: rgba(20, 20, 19, 0.05) !important;\n  color: #9E998E !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] {\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] [data-composer-rail-item]:not([data-composer-rail-item=\"exiting\"]) {\n  background-color: #F3F1EA !important;\n  border: 1px solid rgba(26, 25, 24, 0.10) !important;\n  box-shadow: none !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] [data-composer-rail-item=\"exiting\"] {\n  background-color: transparent !important;\n  border-color: transparent !important;\n  box-shadow: none !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] [data-composer-rail-item] > div,\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] .border-subtle {\n  border-color: #E6E1D7 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] .text-secondary,\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] .text-default {\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] .text-codex-description,\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] .text-tertiary {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] button {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] button:hover {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-rail][data-composer-rail-placement=\"above\"] img.composer-attachment-surface {\n  border-color: rgba(26, 25, 24, 0.12) !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop] aside[role=\"status\"] > div,\nhtml[data-theme=\"light\"] .thread-composer-column aside[role=\"status\"] > div {\n  background-color: #FFFFFF !important;\n  border-color: #DFE2E9 !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop] aside[role=\"status\"] > div > :first-child,\nhtml[data-theme=\"light\"] .thread-composer-column aside[role=\"status\"] > div > :first-child {\n  background-color: rgba(26, 25, 24, 0.07) !important;\n  color: #4A4740 !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop] aside[role=\"status\"] span,\nhtml[data-theme=\"light\"] .thread-composer-column aside[role=\"status\"] span {\n  color: #5B6270 !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop] aside[role=\"status\"] button.underline,\nhtml[data-theme=\"light\"] .thread-composer-column aside[role=\"status\"] button.underline {\n  background-color: rgba(26, 25, 24, 0.07) !important;\n  color: #1D1D1F !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop] aside[role=\"status\"] button.underline:hover,\nhtml[data-theme=\"light\"] .thread-composer-column aside[role=\"status\"] button.underline:hover {\n  background-color: rgba(26, 25, 24, 0.12) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop] aside[role=\"status\"] button[aria-label*=\"Dismiss\" i],\nhtml[data-theme=\"light\"] .thread-composer-column aside[role=\"status\"] button[aria-label*=\"Dismiss\" i],\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop] aside[role=\"status\"] button:last-child:not(.underline),\nhtml[data-theme=\"light\"] .thread-composer-column aside[role=\"status\"] button:last-child:not(.underline) {\n  color: #7D7970 !important;\n}\n\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop] aside[role=\"status\"] button[aria-label*=\"Dismiss\" i]:hover,\nhtml[data-theme=\"light\"] .thread-composer-column aside[role=\"status\"] button[aria-label*=\"Dismiss\" i]:hover,\nhtml[data-theme=\"light\"] [data-thread-composer-backdrop] aside[role=\"status\"] button:last-child:not(.underline):hover,\nhtml[data-theme=\"light\"] .thread-composer-column aside[role=\"status\"] button:last-child:not(.underline):hover {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n  color: #161923 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:disabled .ModelPickerTriggerModelLabel-rz_zsL,\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"][aria-disabled=\"true\"] .ModelPickerTriggerModelLabel-rz_zsL {\n  color: #414654 !important;\n  opacity: 1 !important;\n}\n\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"]:disabled .ModelPickerTriggerEffortText-A0zjPh,\nhtml[data-theme=\"light\"] [data-composer-body][data-cd-comp-mode=\"pill\"] [data-composer-navigation-target=\"reasoning\"][aria-disabled=\"true\"] .ModelPickerTriggerEffortText-A0zjPh {\n  color: #5B6270 !important;\n  opacity: 1 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section p button,\nhtml[data-theme=\"light\"] [data-settings-panel] section .text-secondary button,\nhtml[data-theme=\"light\"] [data-settings-panel] section .text-tertiary button,\nhtml[data-theme=\"light\"] [data-settings-panel] section .text-codex-description button,\nhtml[data-theme=\"light\"] [data-settings-panel] section button.underline,\nhtml[data-theme=\"light\"] [data-settings-panel] section button.inline,\nhtml[data-theme=\"light\"] [data-settings-panel] section button[class*=\"underline\"] {\n  color: #076BD9 !important;\n}\n\nhtml[data-theme=\"light\"] [data-settings-panel] section p button:hover,\nhtml[data-theme=\"light\"] [data-settings-panel] section .text-secondary button:hover,\nhtml[data-theme=\"light\"] [data-settings-panel] section .text-tertiary button:hover,\nhtml[data-theme=\"light\"] [data-settings-panel] section .text-codex-description button:hover,\nhtml[data-theme=\"light\"] [data-settings-panel] section button.underline:hover,\nhtml[data-theme=\"light\"] [data-settings-panel] section button.inline:hover,\nhtml[data-theme=\"light\"] [data-settings-panel] section button[class*=\"underline\"]:hover {\n  color: #A84E30 !important;\n}\n\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel button[aria-current=\"page\"],\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel a[aria-current=\"page\"],\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel button[data-active=\"true\"],\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel [aria-current=\"page\"] svg,\nhtml[data-theme=\"light\"][data-cd-settings-page=\"1\"] .app-shell-left-panel [data-active=\"true\"] svg {\n  color: #1D1D1F !important;\n}\n\n/* ModelPass codex 0.2.0. Generated from src/. See LICENSE and NOTICE. */\nhtml[data-theme=\"light\"] {\n  --mp-canvas: #ffffff;\n  --mp-side: #f5f5f7;\n  --mp-panel: #ffffff;\n  --mp-raised: #eef0f4;\n  --mp-ink: #1d1d1f;\n  --mp-secondary: #414654;\n  --mp-muted: #5b6270;\n  --mp-line: #dfe2e9;\n  --mp-accent: #0066cc;\n  --mp-wash: #e6f1ff;\n  --mp-onAccent: #ffffff;\n  --mp-plus: #047857;\n  --mp-minus: #b42318;\n  --mp-skill: #6941c6;\n  --mp-warn: #8e4b08;\n  --mp-code: #f5f7fa;\n}\nhtml[data-theme=\"dark\"] {\n  --mp-canvas: #0e0f13;\n  --mp-side: #18191f;\n  --mp-panel: #1c1e26;\n  --mp-raised: #262a34;\n  --mp-ink: #f5f5f7;\n  --mp-secondary: #d2d6e0;\n  --mp-muted: #a9b1c0;\n  --mp-line: #343844;\n  --mp-accent: #60a5fa;\n  --mp-wash: #162c49;\n  --mp-onAccent: #0e0f13;\n  --mp-plus: #5fdbac;\n  --mp-minus: #ff918c;\n  --mp-skill: #c5a5ff;\n  --mp-warn: #f6bf60;\n  --mp-code: #171b23;\n}\n/* ModelPass rewrite. Host mappings and selectors adapted from suzhe-graphite-codex 6.1.4 under Apache-2.0. See NOTICE. */\nhtml:is([data-theme='light'], [data-theme='dark']) {\n  --mp-ui:\n    -apple-system, BlinkMacSystemFont, 'Segoe UI Variable', 'PingFang SC', 'Microsoft YaHei UI',\n    sans-serif;\n  --mp-mono: 'Cascadia Mono', ui-monospace, Menlo, Consolas, monospace;\n  --font-sans: var(--mp-ui) !important;\n  --font-mono: var(--mp-mono) !important;\n  --app-color-background-surface: var(--mp-canvas) !important;\n  --app-color-background-primary: var(--mp-canvas) !important;\n  --color-surface: var(--mp-canvas) !important;\n  --color-background-surface: var(--mp-canvas) !important;\n  --color-token-bg-primary: var(--mp-canvas) !important;\n  --wb-surface-primary: var(--mp-canvas) !important;\n  --color-codex-terminal-background: var(--mp-canvas) !important;\n  --app-color-background-surface-under: var(--mp-side) !important;\n  --color-surface-secondary: var(--mp-side) !important;\n  --color-token-side-bar-background: var(--mp-side) !important;\n  --wb-surface-secondary: var(--mp-side) !important;\n  --app-color-background-elevated-primary: var(--mp-panel) !important;\n  --app-color-background-elevated-primary-opaque: var(--mp-panel) !important;\n  --app-color-background-application-menu: var(--mp-panel) !important;\n  --color-surface-elevated: var(--mp-panel) !important;\n  --color-token-dropdown-background: var(--mp-panel) !important;\n  --color-background-panel: var(--mp-panel) !important;\n  --app-color-background-elevated-secondary: var(--mp-raised) !important;\n  --app-color-background-control: var(--mp-raised) !important;\n  --color-surface-tertiary: var(--mp-raised) !important;\n  --color-background-surface-elevated-secondary: var(--mp-raised) !important;\n  --app-color-foreground: var(--mp-ink) !important;\n  --app-color-text-foreground: var(--mp-ink) !important;\n  --color-foreground: var(--mp-ink) !important;\n  --color-text: var(--mp-ink) !important;\n  --color-text-prose: var(--mp-ink) !important;\n  --color-text-primary: var(--mp-ink) !important;\n  --color-text-user-message: var(--mp-ink) !important;\n  --color-token-text-primary: var(--mp-ink) !important;\n  --color-codex-terminal-foreground: var(--mp-ink) !important;\n  --wb-text-primary: var(--mp-ink) !important;\n  --app-color-text-foreground-secondary: var(--mp-secondary) !important;\n  --color-text-secondary: var(--mp-secondary) !important;\n  --wb-text-secondary: var(--mp-secondary) !important;\n  --color-text-tertiary: var(--mp-muted) !important;\n  --wb-text-tertiary: var(--mp-muted) !important;\n  --app-color-text-accent: var(--mp-accent) !important;\n  --app-color-icon-accent: var(--mp-accent) !important;\n  --app-color-border-focus: var(--mp-accent) !important;\n  --color-unread: var(--mp-accent) !important;\n  --app-color-border: var(--mp-line) !important;\n  --app-color-border-light: var(--mp-line) !important;\n  --color-border: var(--mp-line) !important;\n  --color-token-border: var(--mp-line) !important;\n  --wb-border: var(--mp-line) !important;\n  --color-background-user-message: var(--mp-wash) !important;\n  --color-text-chat-accent-purple: var(--mp-skill) !important;\n  --color-background-execution-output: var(--mp-code) !important;\n}\nhtml:is([data-theme='light'], [data-theme='dark']) [data-app-shell-frame] {\n  color: var(--mp-ink);\n  font-family: var(--mp-ui);\n}\nhtml:is([data-theme='light'], [data-theme='dark']) [data-app-shell-titlebar='true'] {\n  color: var(--mp-ink) !important;\n  box-shadow: inset 0 -1px var(--mp-line);\n}\nhtml:is([data-theme='light'], [data-theme='dark']) [data-sidebar-navigation-root] {\n  background-color: var(--mp-side) !important;\n  color: var(--mp-secondary) !important;\n  font-family: var(--mp-ui);\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  [data-sidebar-navigation-root]\n  :is(button, a, [role='treeitem']):hover {\n  background-color: var(--mp-raised) !important;\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  [data-sidebar-navigation-root]\n  :is([aria-current='page'], [aria-current='true'], [aria-selected='true']) {\n  background-color: var(--mp-wash) !important;\n  color: var(--mp-accent) !important;\n  border-radius: 9px;\n  box-shadow: inset 3px 0 var(--mp-accent);\n}\nhtml:is([data-theme='light'], [data-theme='dark']) [data-user-message-bubble='true'] {\n  background-color: var(--mp-wash) !important;\n  color: var(--mp-ink) !important;\n  border-radius: 18px 18px 6px 18px !important;\n  overflow-wrap: anywhere;\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  :is(\n    [data-markdown-text-style='assistant-message'],\n    [data-local-conversation-final-assistant],\n    [data-turn-response='answer']\n  ) {\n  font-family: var(--mp-ui) !important;\n  color: var(--mp-ink) !important;\n  line-height: 1.72;\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  :is(\n    [data-markdown-text-style='assistant-message'],\n    [data-local-conversation-final-assistant],\n    [data-turn-response='answer']\n  )\n  :is(p, li) {\n  line-height: 1.72;\n  overflow-wrap: anywhere;\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  :is(\n    [data-markdown-text-style='assistant-message'],\n    [data-local-conversation-final-assistant],\n    [data-turn-response='answer']\n  )\n  a {\n  color: var(--mp-accent) !important;\n  text-underline-offset: 0.2em;\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  :is(\n    [data-markdown-text-style='assistant-message'],\n    [data-local-conversation-final-assistant],\n    [data-turn-response='answer']\n  )\n  blockquote {\n  border-inline-start: 3px solid var(--mp-accent);\n  padding-inline-start: 1em;\n  color: var(--mp-secondary);\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  :is(\n    [data-markdown-text-style='assistant-message'],\n    [data-local-conversation-final-assistant],\n    [data-turn-response='answer']\n  )\n  :is(pre, code) {\n  font-family: var(--mp-mono) !important;\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  :is(\n    [data-markdown-text-style='assistant-message'],\n    [data-local-conversation-final-assistant],\n    [data-turn-response='answer']\n  )\n  pre {\n  background-color: var(--mp-code) !important;\n  border-radius: 12px;\n  box-shadow: inset 0 0 0 1px var(--mp-line);\n  line-height: 1.6;\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  :is(\n    [data-markdown-text-style='assistant-message'],\n    [data-local-conversation-final-assistant],\n    [data-turn-response='answer']\n  )\n  :is(p, li, td)\n  > code {\n  color: var(--mp-skill) !important;\n  border-radius: 5px;\n  padding: 0.08em 0.33em;\n  background-color: var(--mp-code) !important;\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  :is(\n    [data-markdown-text-style='assistant-message'],\n    [data-local-conversation-final-assistant],\n    [data-turn-response='answer']\n  )\n  :is(th, td) {\n  border-color: var(--mp-line);\n  font-variant-numeric: tabular-nums;\n}\nhtml:is([data-theme='light'], [data-theme='dark']) [data-composer-layout] {\n  --composer-border-radius: 18px !important;\n  --composer-layout-surface-background: var(--mp-panel) !important;\n  --composer-layout-surface-fill: var(--mp-panel) !important;\n  --composer-layout-surface-backdrop-filter: none !important;\n  background-color: var(--mp-panel) !important;\n  color: var(--mp-ink) !important;\n  border-radius: 18px !important;\n  box-shadow:\n    0 0 0 1px var(--mp-line),\n    0 5px 16px #0310240a !important;\n}\nhtml:is([data-theme='light'], [data-theme='dark']) [data-composer-layout]:focus-within {\n  box-shadow:\n    0 0 0 1px var(--mp-accent),\n    0 0 0 4px var(--mp-wash) !important;\n}\nhtml:is([data-theme='light'], [data-theme='dark']) [data-composer-layout] [contenteditable='true'] {\n  caret-color: var(--mp-accent);\n  font-family: var(--mp-ui);\n}\nhtml:is([data-theme='light'], [data-theme='dark'])\n  [data-app-shell-frame]\n  :is(button, a):focus-visible {\n  outline: 2px solid var(--mp-accent) !important;\n  outline-offset: 2px;\n}\nhtml:is([data-theme='light'], [data-theme='dark']) [data-app-shell-frame] ::selection {\n  color: var(--mp-onAccent);\n  background: var(--mp-accent);\n}\n@media (prefers-reduced-motion: no-preference) {\n  html:is([data-theme='light'], [data-theme='dark']) [data-composer-layout] {\n    transition: box-shadow 0.14s ease-out;\n  }\n}\n\n/* ModelPass Blue / host overrides for the extended session. */\n:root[data-mp-engine] {\n  --mp-accent: #0066cc;\n  --mp-canvas: #fff;\n  --mp-side: #f5f5f7;\n  --mp-panel: #fff;\n  --mp-ink: #1d1d1f;\n  --mp-muted: #5b6270;\n  --mp-line: #dfe2e9;\n  --mp-wash: #e6f1ff;\n  --mp-raised: #eef0f4;\n  --mp-code: #f5f7fa;\n  --mp-plus: #047857;\n  --mp-minus: #b42318;\n}\n:root[data-mp-engine][data-theme='dark'],\n:root[data-mp-engine][data-ag-theme-mode='dark'] {\n  --mp-accent: #60a5fa;\n  --mp-canvas: #0e0f13;\n  --mp-side: #18191f;\n  --mp-panel: #1c1e26;\n  --mp-ink: #f5f5f7;\n  --mp-muted: #a9b1c0;\n  --mp-line: #343844;\n  --mp-wash: #162c49;\n  --mp-raised: #262a34;\n  --mp-code: #171b23;\n  --mp-plus: #5fdbac;\n  --mp-minus: #ff918c;\n}\nhtml[data-mp-engine],\nhtml[data-mp-engine] body:is(.dark, :not(.dark)) {\n  --cd-accent: var(--mp-accent) !important;\n  --cd-accent-dot: var(--mp-accent) !important;\n  --cd-link: var(--mp-accent) !important;\n  --cd-surface-0: var(--mp-canvas) !important;\n  --cd-surface-1: var(--mp-side) !important;\n  --cd-surface-3: var(--mp-panel) !important;\n  --cd-surface-bubble: var(--mp-wash) !important;\n  --cd-surface-selected: var(--mp-wash) !important;\n  --cd-surface-code: var(--mp-code) !important;\n  --cd-ink-1: var(--mp-ink) !important;\n  --cd-ink-3: var(--mp-muted) !important;\n  --cd-border-default: var(--mp-line) !important;\n  --cd-reading-w: 776px !important;\n  --cd-compose-w: 808px !important;\n  --cd-diff-add: var(--mp-plus) !important;\n  --cd-diff-del: var(--mp-minus) !important;\n}\nhtml[data-mp-engine] :is([data-user-message-bubble='true'], .agy-user-bubble) {\n  background-color: var(--mp-wash) !important;\n  border-radius: 16px 16px 5px 16px !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--mp-accent) 13%, transparent) !important;\n}\nhtml[data-mp-engine] .cd-rail-inner {\n  border-inline-start: 1px solid var(--mp-line);\n  background: var(--mp-side);\n  border-radius: 16px;\n}\nhtml[data-mp-engine] :is(.cd-rail-ring-arc, .cd-rail-ring-svg) {\n  color: var(--mp-accent);\n}\nhtml[data-mp-engine] :is(.cd-rail-btn, .cd-rail) :focus-visible {\n  outline: 2px solid var(--mp-accent) !important;\n}\nhtml[data-mp-engine][data-mp-read='1'] :is([data-markdown-root], [data-turn-transcript]) :is(p, li) {\n  font-size: 17px !important;\n  line-height: 1.9 !important;\n}\nhtml[data-mp-engine][data-mp-still='1']\n  :is(.cd-wm-strip, .cd-shimmer-text, .cd-rail, .cd-instant-row, .cd-rail-inner, .cd-wm-layer) {\n  animation-play-state: paused !important;\n  transition-duration: 0s !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  html[data-mp-engine] :is(.cd-wm-strip, .cd-shimmer-text, .cd-instant-row) {\n    animation-play-state: paused !important;\n  }\n}\n";
 const previous=new Set(document.querySelectorAll('[data-cdx-ui],.cd-rail,.cd-rail-btn,.cd-instant-row,#cd-md-shared'));
 let disposed=false;
 function dispose(){
   if(disposed)return;
   disposed=true;
   while(unmount.length){try{unmount.pop()()}catch{}}
   try{window.__cdxPrebootClean?.()}catch{}
   style.remove();
   for(const n of document.querySelectorAll('[data-cdx-ui],.cd-rail,.cd-rail-btn,.cd-instant-row,#cd-md-shared'))if(!previous.has(n))n.remove();
   for(const attr of [...root.attributes]){
     if(/^(data-cd-|data-mp-|data-ag-(?:theme-mode|window-hidden|os)$)/.test(attr.name)){
       if(oldAttrs.has(attr.name))root.setAttribute(attr.name,oldAttrs.get(attr.name));
       else root.removeAttribute(attr.name);
     }
   }
   for(const name of ['__cdSelOpt','__cdxPerfStats','__cdDots'])try{delete window[name]}catch{}
   delete window[slot];
 }
 try{
   root.setAttribute('data-mp-engine',host);
   document.head.append(style);
   // Statements from src/marks.js and src/panel.js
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

   // Modules are ordered by the engine manifest. ctx is private to this window.
   /* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
(function cdxGraphitePatch() {
  const _patchGen = (window.__cdxPatchGen = (window.__cdxPatchGen || 0) + 1);
  if (typeof window.__cdxSelfClean === "function") {
    try {
      window.__cdxSelfClean();
    } catch {}
  }

  const _bus = {
    gen: _patchGen,
    cleanups: [],
    slowTicks: [],
    visHandlers: [],
    langHandlers: [],
    styleHandlers: [],
    shellKick: null,
    composerKick: null,
    messageKick: null,
    statusKick: null,
    dividerKick: null,
    railKick: null,
    popoverKick: null,
    beginSwitch: null,
    clearNewDivider: null,
    notifySend: null,
    closePasteModal: null
  };
  const onClean = (fn) => {
    if (typeof fn === "function") _bus.cleanups.push(fn);
  };

  const _rootEl = document.documentElement;
  const _platRaw =
    (navigator.userAgentData && navigator.userAgentData.platform) ||
    navigator.platform ||
    navigator.userAgent ||
    "";
  const _cdOs = /mac/i.test(_platRaw) ? "mac" : /win/i.test(_platRaw) ? "win" : "linux";
  _rootEl.setAttribute("data-cd-os", _cdOs);
  _rootEl.setAttribute("data-cd-codex-graphite", "1");

  let _blurTimer = 0;
  const _syncHidden = () => {
    if (document.hidden) {
      if (_rootEl.getAttribute("data-cd-window-hidden") !== "1") _rootEl.setAttribute("data-cd-window-hidden", "1");
    } else if (_rootEl.hasAttribute("data-cd-window-hidden")) {
      _rootEl.removeAttribute("data-cd-window-hidden");
    }
    for (let i = 0; i < _bus.visHandlers.length; i++) {
      try {
        _bus.visHandlers[i]();
      } catch {}
    }
  };

  const _onWinBlur = () => {
    if (_blurTimer) window.clearTimeout(_blurTimer);
    _blurTimer = window.setTimeout(() => {
      _blurTimer = 0;
      if (!document.hasFocus()) _rootEl.setAttribute("data-cd-win-unfocused", "1");
    }, 12000);
  };

  const _wakeWindow = () => {
    if (_blurTimer) {
      window.clearTimeout(_blurTimer);
      _blurTimer = 0;
    }
    if (_rootEl.hasAttribute("data-cd-win-unfocused")) _rootEl.removeAttribute("data-cd-win-unfocused");
  };

  const _isAttrVisible = (el) => {
    if (!el || !el.isConnected || el.hidden || el.hasAttribute("inert") || el.getAttribute("aria-hidden") === "true") {
      return false;
    }
    if (el.classList && el.classList.contains("hidden")) return false;
    if (el.style && el.style.display === "none") return false;
    return true;
  };
  _bus.isAttrVisible = _isAttrVisible;

  const _isVisible = (el) => Boolean(_isAttrVisible(el) && (el.offsetParent !== null || el.offsetWidth > 0));
  _bus.isVisible = _isVisible;

  const _pickVisibleNode = (list) => {
    if (!list || !list.length) return null;
    if (list.length === 1) return _isAttrVisible(list[0]) ? list[0] : null;
    let firstAttr = null;
    let attrCount = 0;
    for (let i = 0; i < list.length; i++) {
      if (_isAttrVisible(list[i])) {
        if (!firstAttr) firstAttr = list[i];
        attrCount++;
      }
    }
    if (attrCount === 0) return null;
    if (attrCount === 1) return firstAttr;
    for (let i = 0; i < list.length; i++) {
      if (_isAttrVisible(list[i]) && list[i].offsetParent !== null) return list[i];
    }
    return firstAttr;
  };

  _bus.getActiveMainPane = () => {
    const panes = document.querySelectorAll('[data-app-shell-main-pane="true"]');
    return _pickVisibleNode(panes) || panes[0] || null;
  };

  _bus.getActivePage = () => {
    const pages = document.querySelectorAll('[data-app-shell-active-page="true"]');
    const visPage = _pickVisibleNode(pages);
    if (visPage) return visPage;
    const tbs = document.querySelectorAll('[data-app-shell-titlebar="true"]');
    const visTb = _pickVisibleNode(tbs);
    if (visTb) {
      const host = visTb.closest("[data-app-shell-active-page]") || visTb.closest('[data-app-shell-main-pane="true"]');
      if (host) return host;
    }
    const panes = document.querySelectorAll('[data-app-shell-main-pane="true"]');
    const visPane = _pickVisibleNode(panes);
    if (visPane) return visPane;
    return document;
  };

  let _oddRO = null;
  let _oddPane = null;
  let _lastOddW = 0;
  const _syncOddWidth = (roEntries) => {
    let w = 0;
    if (Array.isArray(roEntries) && roEntries[0] && roEntries[0].contentRect) {
      w = Math.round(roEntries[0].contentRect.width);
    } else if (_oddPane && _oddPane.isConnected && _isAttrVisible(_oddPane) && _lastOddW > 0) {
      return;
    } else {
      const pane = _bus.getActiveMainPane();
      if (pane && pane !== _oddPane && typeof ResizeObserver === "function") {
        if (_oddRO) _oddRO.disconnect();
        _oddPane = pane;
        _oddRO = new ResizeObserver(_syncOddWidth);
        _oddRO.observe(pane);
      }
      w = pane ? pane.offsetWidth : window.innerWidth;
    }
    if (w > 0) _lastOddW = w;
    const isOdd = (w & 1) === 1;
    if (isOdd) {
      if (_rootEl.getAttribute("data-cd-odd-w") !== "1") _rootEl.setAttribute("data-cd-odd-w", "1");
    } else if (_rootEl.hasAttribute("data-cd-odd-w")) {
      _rootEl.removeAttribute("data-cd-odd-w");
    }
  };
  _bus.syncOddWidth = _syncOddWidth;

  _bus.fireLangHandlers = () => {
    for (let i = 0; i < _bus.langHandlers.length; i++) {
      try {
        _bus.langHandlers[i]();
      } catch {}
    }
  };

  _syncHidden();
  _syncOddWidth();
  document.addEventListener("visibilitychange", _syncHidden, { passive: true });
  window.addEventListener("blur", _onWinBlur, { passive: true });
  window.addEventListener("focus", _wakeWindow, { passive: true });
  document.addEventListener("pointerenter", _wakeWindow, { passive: true });
  document.addEventListener("pointerdown", _wakeWindow, { capture: true, passive: true });
  window.addEventListener("resize", _syncOddWidth, { passive: true });

  let _cachedQC = null;
  let _qcTriedAt = 0;
  _bus.getQueryClient = () => {
    if (_cachedQC && typeof _cachedQC.getQueryCache === "function") return _cachedQC;
    const now = performance.now();
    if (now - _qcTriedAt < 8000) return null;
    _qcTriedAt = now;
    try {
      const rootEl = document.getElementById("root") || document.body.firstElementChild;
      if (!rootEl) return null;
      const fk = Object.keys(rootEl).find((k) => k.startsWith("__reactContainer") || k.startsWith("__reactFiber"));
      if (!fk) return null;
      const q = [rootEl[fk]];
      let head = 0;
      const seen = new Set();
      let steps = 0;
      while (head < q.length && steps < 2500) {
        const f = q[head++];
        if (!f || seen.has(f)) continue;
        seen.add(f);
        steps++;
        const v = f.memoizedProps && f.memoizedProps.value;
        if (v && typeof v === "object" && typeof v.getQueryCache === "function") {
          _cachedQC = v;
          return v;
        }
        if (f.child) q.push(f.child);
        if (f.sibling) q.push(f.sibling);
      }
    } catch {}
    return null;
  };

  const _normLocale = (raw) => {
    const s = String(raw || "").trim().toLowerCase().replace(/_/g, "-");
    if (!s) return "";
    if (s === "zh-tw" || s === "zh-hk" || s === "zh-mo" || s.startsWith("zh-hant")) return "zh-TW";
    if (s.startsWith("zh")) return "zh-CN";
    if (s.startsWith("ja")) return "ja";
    if (s.startsWith("ko")) return "ko";
    if (s.startsWith("en")) return "en";
    return "en";
  };
  _bus.normLocale = _normLocale;

  let _locCache = "";
  let _locCacheAt = 0;
  _bus.invalidateLocale = () => {
    _locCache = "";
    _locCacheAt = 0;
  };
  _bus.getLocale = () => {
    const now = performance.now();
    if (_locCache && now - _locCacheAt < 10000) return _locCache;
    let resolved = "";
    try {
      const qc = _bus.getQueryClient();
      if (qc) {
        const all = qc.getQueryCache().getAll();
        for (let i = 0; i < all.length; i++) {
          const k = all[i].queryKey;
          if (Array.isArray(k) && k[0] === "vscode" && k[1] === "locale-info" && all[i].state && all[i].state.data) {
            const loc = all[i].state.data.ideLocale || all[i].state.data.systemLocale;
            if (loc) {
              resolved = _normLocale(loc);
              break;
            }
          }
        }
      }
    } catch {}
    if (!resolved) {
      if (_rootEl.lang && _rootEl.lang.trim()) resolved = _normLocale(_rootEl.lang);
      else resolved = _normLocale(navigator.language || "en") || "en";
    }
    _locCache = resolved;
    _locCacheAt = now;
    return resolved;
  };

  _bus.getActiveThreadId = () => {
    const active = document.querySelector('[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-active="true"]');
    if (active) {
      let tid = active.getAttribute("data-app-action-sidebar-thread-id") || "";
      if (tid.startsWith("local:")) tid = tid.slice(6);
      if (tid) return tid;
    }
    const cloudActive = document.querySelector('[data-sidebar-archive-chatgpt-id][aria-current="page"]');
    if (cloudActive) {
      const cid = cloudActive.getAttribute("data-sidebar-archive-chatgpt-id") || "";
      if (cid) return "cloud:" + cid;
    }
    const activePage = _bus.getActivePage();
    const u = activePage && activePage.querySelector ? activePage.querySelector("[data-response-update-thread]") : null;
    if (u) return u.getAttribute("data-response-update-thread") || "";
    return "";
  };

  const _KNOWN_EXT_RE = /\.(?:txt|md|mdx|log|json|ya?ml|toml|ini|cfg|conf|xml|csv|tsv|mjs|cjs|jsx?|tsx?|py|sh|ps1|bat|sql|css|scss|html?|go|rs|java|c|cpp|h|hpp|rb|php)$/i;
  const _WIN_RES_RE = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i;
  _bus.deriveTxtFileName = (text, seq) => {
    const rawLines = String(text || "").split(/\r?\n/).slice(0, 20);
    for (let i = 0; i < rawLines.length; i++) {
      const cleaned = rawLines[i]
        .replace(/^[#>*`\-•\d.\s]+/, "")
        .replace(/[*_`~[\]()<>:"/\\|?]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (cleaned.length >= 3) {
        let stem = cleaned.slice(0, 26).trim().replace(/\s+/g, "-").replace(/\.+$/, "");
        if (!stem || _WIN_RES_RE.test(stem)) stem = `pasted-${seq || 1}`;
        if (_KNOWN_EXT_RE.test(stem)) return stem;
        return stem + ".txt";
      }
    }
    return `pasted-${seq || 1}.txt`;
  };

  const _utf8Encoder = typeof TextEncoder === "function" ? new TextEncoder() : null;
  _bus.countLinesFast = (text) => {
    const s = String(text || "");
    let n = 1;
    for (let i = 0; i < s.length; i++) {
      if (s.charCodeAt(i) === 10) n++;
    }
    return n;
  };
  _bus.fmtBytes = (text) => {
    const s = String(text || "");
    const bytes = _utf8Encoder ? _utf8Encoder.encode(s).length : s.length;
    if (bytes >= 1048576) return (bytes / 1048576).toFixed(1) + " MB";
    if (bytes >= 1024) return (bytes / 1024).toFixed(1) + " KB";
    return bytes + " B";
  };

  onClean(() => {
    if (_blurTimer) window.clearTimeout(_blurTimer);
    if (_oddRO) _oddRO.disconnect();
    _oddRO = null;
    _oddPane = null;
    document.removeEventListener("visibilitychange", _syncHidden);
    window.removeEventListener("blur", _onWinBlur);
    window.removeEventListener("focus", _wakeWindow);
    document.removeEventListener("pointerenter", _wakeWindow);
    document.removeEventListener("pointerdown", _wakeWindow, true);
    window.removeEventListener("resize", _syncOddWidth);
    _rootEl.removeAttribute("data-cd-os");
    _rootEl.removeAttribute("data-cd-odd-w");
    _rootEl.removeAttribute("data-cd-codex-graphite");
    _rootEl.removeAttribute("data-cd-window-hidden");
    _rootEl.removeAttribute("data-cd-win-unfocused");
  });

/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  (function initPerfEngines() {
    const perfStats = (window.__cdxPerfStats = {
      focusRulesParked: 0,
      focusMode: "pointer",
      globalInvalidatorsParked: 0,
      rtlRulesParked: 0,
      animTimelineParked: 0,
      backdropBlurStripped: 0,
      isRulesOptimized: 0,
      isRulesSkipped: 0,
      isRulesFailed: 0,
      asyncImagesMarked: 0,
      sheetsScanned: 0,
      dedupedPointerListeners: 0,
      overlayQsCached: 0,
      codeBlockQsCached: 0,
      typingListenersGated: 0,
      txEventsCoalesced: 0,
      scrollSelSkipped: 0,
      heightAnimsSkipped: 0
    });
    window.__cdSelOpt = perfStats;

    const hasFocusVisibleHas = (sel) => {
      let from = 0;
      for (;;) {
        const at = sel.indexOf(":has(", from);
        if (at < 0) return false;
        let depth = 0;
        let end = -1;
        for (let i = at + 4; i < sel.length; i++) {
          if (sel[i] === "(") depth++;
          else if (sel[i] === ")" && --depth === 0) {
            end = i;
            break;
          }
        }
        if (end < 0) return false;
        if (sel.slice(at, end).includes("focus-visible")) return true;
        from = at + 5;
      }
    };

    const PLACEHOLDER = "cd-z{}";
    const NESTED_PLACEHOLDER = "&:is(cd-z){}";
    const getPlaceholder = (container) => (container && container.selectorText ? NESTED_PLACEHOLDER : PLACEHOLDER);
    const MAX_VARIANTS = 24;
    const seenFocusSheets = new WeakSet();
    const seenOptSheets = new WeakSet();
    const focusRecords = [];
    const globalInvRecords = [];
    const rtlRecords = [];
    const animTlRecords = [];
    const blurRecords = [];
    const blurOrigCss = new WeakMap();
    const optRecords = [];
    const forcedColorsActive = Boolean(window.matchMedia && window.matchMedia("(forced-colors: active)").matches);
    let mode = "keyboard";

    const stripBareButtonHas = (rule) => {
      const sel = rule.selectorText || "";
      if (!/button:has\(\s*[+~]/i.test(sel)) return null;
      let rewritten = sel;
      let cursor = 0;
      for (;;) {
        const at = rewritten.toLowerCase().indexOf(":is(", cursor);
        if (at < 0) break;
        const close = matchParen(rewritten, at + 3);
        if (close < 0) break;
        const inner = rewritten.slice(at + 4, close);
        if (/button:has\(\s*[+~]/i.test(inner)) {
          const keptInner = splitTop(inner).filter((s) => s && !/button:has\(\s*[+~]/i.test(s));
          if (keptInner.length === 1) {
            rewritten = rewritten.slice(0, at) + keptInner[0] + rewritten.slice(close + 1);
            cursor = at + keptInner[0].length;
            continue;
          }
          if (keptInner.length > 1) {
            const rep = `:is(${keptInner.join(", ")})`;
            rewritten = rewritten.slice(0, at) + rep + rewritten.slice(close + 1);
            cursor = at + rep.length;
            continue;
          }
        }
        cursor = close + 1;
      }
      if (rewritten !== sel && !/button:has\(\s*[+~]/i.test(rewritten)) {
        return `${rewritten} { ${rule.style.cssText} }`;
      }
      const kept = splitTop(rewritten).filter((s) => s && !/button:has\(\s*[+~]/i.test(s));
      if (!kept.length) return PLACEHOLDER;
      return `${kept.join(", ")} { ${rule.style.cssText} }`;
    };

    const stripJoinedDescendant = (rule) => {
      const sel = rule.selectorText || "";
      const joinedRe = /\.joined-PsQ4vh\s*>\s*(?::not\(:(?:first|last)-child\)\s+|:is\([^)]*\):not\(:(?:first|last)-child\))/i;
      if (!joinedRe.test(sel)) return null;
      const kept = splitTop(sel).filter((s) => s && !joinedRe.test(s));
      if (!kept.length) return PLACEHOLDER;
      return `${kept.join(", ")} { ${rule.style.cssText} }`;
    };

    const stripKnownSafeHasBranch = (rule) => {
      const sel = rule.selectorText || "";
      const parts = splitTop(sel);
      if (parts.length < 2) return null;
      const kept = parts.filter((p) => !p.includes(":has("));
      if (!kept.length || kept.length === parts.length) return null;
      return `${kept.join(", ")} { ${rule.style.cssText} }`;
    };

    const isGlobalHasInvalidator = (sel) => {
      if (!sel) return false;
      if (/\.joined-PsQ4vh\s*>\s*(?::not\(:(?:first|last)-child\)\s+|:is\([^)]*\):not\(:(?:first|last)-child\))/i.test(sel)) return true;
      if (/\.Marker-yc4AoL\b/.test(sel)) return true;
      if (!sel.includes(":has(")) return false;
      if (/button:has\(\s*[+~]/i.test(sel)) return true;
      if (/data-content-search-turn-key\]:not\(:has\(/.test(sel)) return true;
      if (/fallbackDragRegion-Sk6O8b:has\(/.test(sel)) return true;
      if (/group\\\/thread-scroll-layout\):has\(/.test(sel)) return true;
      if (/:has\(\[data-compact-status-slot-clearance\]\)/.test(sel)) return true;
      if (/data-thread-floating-chat-actions\]\)\s+\.thread-scroll-container/.test(sel)) return true;
      if (/data-thread-scroll-footer[^\]]*\]:focus-within/.test(sel)) return true;
      if (/\[data-app-shell-workspace\]:has\(\[data-app-shell-rail-header-divider\]/.test(sel)) return true;
      if (/\[data-app-shell-main-pane\]:has\(\[data-pip-obstacle/.test(sel)) return true;
      if (/\.opening-fBPUlY(?::has\(|\s+:has\()|data-chatgpt-agent-turn-start/.test(sel)) return true;
      if (/\.toolbar-R3pcIh:has\(button\)\s*~\s*div\s+\.thread-scroll-container/.test(sel)) return true;
      if (/^:has\(div:not\(\[role="group"\]\)\)/.test(sel.trim())) return true;
      if (/^&:has\(\s*>\s*:not\(:empty\)\s*\)$/.test(sel.trim())) return true;
      if (/^&:has\(:active\)$/.test(sel.trim())) return true;
      if (/\.ViewControls-Qvy4rg:has\(\s*>\s*\.HeaderShortcuts-bZb9rG/.test(sel)) return true;
      if (/\.PendingHomeComposer-IU69SR:not\(:has\(/.test(sel)) return true;
      if (/data-flight-|Passengers-|adjustmentImage-|markerContainer-|data-d-component|data-d-stream-run|mapboxgl-|popcorn-/.test(sel)) return true;
      if (/^body:has\(\.business-nudge-card\)/i.test(sel.trim())) return true;
      if (/space-preview-paper:has\(\s*>\s*div\[inert\]\)/i.test(sel)) return true;
      if (/^&:not\(:has\(button:active\)\)$/i.test(sel.trim())) return true;
      if (/:has\(\.composer-question-open\)|:has\(\[data-composer-expand-toggle\]\)|:has\(\[data-composer-expandable\]\)/.test(sel)) return true;
      if (/transcriptContent-l_FOQD:has\(\[data-thread-reading-passage\]\)/.test(sel)) return true;
      if (/footer-A8ZvKV:has\(\[data-thread-composer-backdrop\]/.test(sel)) return true;
      if (/printDocument-v_w5Ax/.test(sel)) return true;
      if (/group-has-\\\[\\:disabled\\\]/.test(sel)) return true;
      if (/has-\\\[\\\[data-thread-focus-mode\\\]\\\]/.test(sel)) return true;
      if (/thread-composer-column:has\(\[data-composer-match-home-size\]\)/.test(sel)) return true;
      if (/ComposerLayoutBody-uBBf1A:has\(/.test(sel)) return true;
      if (/(?:DefaultSurface-CzJdYN|HomeDefaultSurface-TqUksh)[^:]*\[data-composer-layout="single-line"\]:has\(/.test(sel)) return true;
      if (/^:where\(\.messaging-root\)/.test(sel.trim())) return true;
      if (/MultilineInput-YBUsW7[^:]*:not\([^)]*\):has\(/.test(sel)) return true;
      if (/FooterActions-YmzKe5:has\(\[data-dictation-button\]\)/.test(sel)) return true;
      if (/composerHorizontalRules-ykRxKL.*\.ProseMirror.*:has\(/.test(sel)) return true;
      if (/(?:attached-uA8vni|rail-HBgXIR|item-pgg3ON)/.test(sel)) return true;
      if (/^&:has\(\s*>\s*\[data-composer-rail-/.test(sel.trim())) return true;
      if (/^&:not\(:has\(button\)\)$/.test(sel.trim())) return true;
      if (/\[data-floating-navigation-rail-list\]/.test(sel)) return true;
      if (/\[data-virtualized-turn\]:has\(\.exiting-UaExOD/.test(sel)) return true;
      if (/\.Material-oi9n4Q\[data-avatar-overlay-material-variant=/.test(sel)) return true;
      if (/\.label-Dy1QlV:has\(\s*>\s*\[data-viewer-header-collapsed\]\)/.test(sel)) return true;
      return false;
    };

    const isRtlDocument = () =>
      Boolean(
        (_rootEl && (_rootEl.dir === "rtl" || _rootEl.getAttribute("dir") === "rtl")) ||
          (document.body && document.body.dir === "rtl")
      );

    const isUnusedDirOrForced = (sel) => {
      if (!sel) return false;
      if (!isRtlDocument() && sel.includes(":dir(rtl)")) return true;
      if (!forcedColorsActive && /forced-colors/i.test(sel)) return true;
      return false;
    };

    const isScrollAnimTimelineRule = (r) => {
      const sel = r.selectorText || "";
      const txt = (r.style && r.style.cssText) || "";
      const raw = r.cssText || "";
      if (!txt.includes("animation-timeline") && !raw.includes("animation-timeline")) return false;
      return /vertical-scroll-fade-mask|horizontal-scroll-fade-mask|loading-shimmer-mask|FadeListDecoration-|LoadingResultsShimmer-/.test(sel);
    };

    const hasBackdropBlur = (r) => {
      const st = r.style;
      if (!st) return false;
      const v = st.getPropertyValue("backdrop-filter") || st.getPropertyValue("-webkit-backdrop-filter") || "";
      return /blur\(/i.test(v);
    };

    const pointerText = (rule) => {
      const sel = rule.selectorText || "";
      const kept = splitTop(sel).filter((p) => p && !hasFocusVisibleHas(p));
      if (kept.length > 0 && kept.length < splitTop(sel).length) {
        return `${kept.join(", ")} { ${rule.style.cssText} }`;
      }
      return null;
    };

    const collectFocus = (container) => {
      const rules = container.cssRules;
      if (!rules) return;
      for (let i = 0; i < rules.length; i++) {
        const r = rules[i];
        if (r.selectorText) {
          if (isUnusedDirOrForced(r.selectorText)) {
            rtlRecords.push({ container, original: r.cssText, rule: r, parked: false });
            continue;
          }
          if (isGlobalHasInvalidator(r.selectorText)) {
            const forceFullPark = /\.Marker-yc4AoL\b|\[data-floating-navigation-rail-list\]/.test(r.selectorText);
            globalInvRecords.push({
              container,
              original: r.cssText,
              replacement: forceFullPark
                ? getPlaceholder(container)
                : stripBareButtonHas(r) || stripJoinedDescendant(r) || stripKnownSafeHasBranch(r) || getPlaceholder(container),
              rule: r,
              parked: false
            });
            continue;
          }
          if (isScrollAnimTimelineRule(r)) {
            animTlRecords.push({ container, original: r.cssText, rule: r, parked: false });
            continue;
          }
          if (hasFocusVisibleHas(r.selectorText)) {
            focusRecords.push({ container, original: r.cssText, pointer: pointerText(r), rule: r, state: "keyboard" });
            continue;
          }
          if (hasBackdropBlur(r)) {
            blurOrigCss.set(r, r.cssText);
            blurRecords.push({
              rule: r,
              bf: r.style.getPropertyValue("backdrop-filter"),
              bfPrio: r.style.getPropertyPriority("backdrop-filter"),
              wbf: r.style.getPropertyValue("-webkit-backdrop-filter"),
              wbfPrio: r.style.getPropertyPriority("-webkit-backdrop-filter"),
              stripped: false
            });
          }
        }
        if (r.cssRules && r.cssRules.length) collectFocus(r);
      }
    };

    const swapTo = (rec, text) => {
      const idx = Array.prototype.indexOf.call(rec.container.cssRules, rec.rule);
      if (idx < 0) return false;
      try {
        rec.container.insertRule(text, idx + 1);
        rec.container.deleteRule(idx);
        rec.rule = rec.container.cssRules[idx];
        return true;
      } catch {
        return false;
      }
    };

    const applyFocusRec = (rec) => {
      if (rec.state === mode || !rec.rule) return;
      if (swapTo(rec, mode === "pointer" ? rec.pointer || getPlaceholder(rec.container) : rec.original)) {
        rec.state = mode;
      }
    };

    const setMode = (next) => {
      if (next === mode) return;
      mode = next;
      let parked = 0;
      for (let i = 0; i < focusRecords.length; i++) {
        applyFocusRec(focusRecords[i]);
        if (focusRecords[i].state === "pointer") parked++;
      }
      perfStats.focusRulesParked = parked;
      perfStats.focusMode = next;
      _rootEl.setAttribute("data-cd-input", next);
    };

    const isIdent = (c) => /[A-Za-z0-9_\-\u00a0-\uffff\\]/.test(c);
    const scanTop = (s, onTop) => {
      let depth = 0;
      let quote = "";
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (quote) {
          if (c === "\\") i++;
          else if (c === quote) quote = "";
          continue;
        }
        if (c === "\\") {
          i++;
          continue;
        }
        if (c === '"' || c === "'") quote = c;
        else if (c === "(" || c === "[") depth++;
        else if (c === ")" || c === "]") depth--;
        else if (depth === 0 && onTop(c, i) === false) return;
      }
    };
    const splitTop = (s) => {
      const parts = [];
      let last = 0;
      scanTop(s, (c, i) => {
        if (c === ",") {
          parts.push(s.slice(last, i).trim());
          last = i + 1;
        }
      });
      parts.push(s.slice(last).trim());
      return parts.filter(Boolean);
    };
    const matchParen = (s, open) => {
      let depth = 0;
      let quote = "";
      for (let i = open; i < s.length; i++) {
        const c = s[i];
        if (quote) {
          if (c === "\\") i++;
          else if (c === quote) quote = "";
          continue;
        }
        if (c === "\\") {
          i++;
          continue;
        }
        if (c === '"' || c === "'") quote = c;
        else if (c === "(") depth++;
        else if (c === ")" && --depth === 0) return i;
      }
      return -1;
    };
    const isComplex = (s) => {
      let complex = false;
      scanTop(s.trim(), (c) => {
        if (/[\s>+~]/.test(c)) {
          complex = true;
          return false;
        }
      });
      return complex;
    };
    const LEGACY_PE = /^(before|after|first-line|first-letter)$/i;
    const addSpec = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
    const cmpSpec = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
    const maxSpec = (list) => list.map(calcSpec).reduce((m, s) => (cmpSpec(s, m) > 0 ? s : m), [0, 0, 0]);
    function calcSpec(s) {
      let r = [0, 0, 0];
      let i = 0;
      const readIdent = () => {
        const start = i;
        while (i < s.length && isIdent(s[i])) i += s[i] === "\\" ? 2 : 1;
        return s.slice(start, i);
      };
      while (i < s.length) {
        const c = s[i];
        if (c === "#") {
          i++;
          readIdent();
          r = addSpec(r, [1, 0, 0]);
        } else if (c === ".") {
          i++;
          readIdent();
          r = addSpec(r, [0, 1, 0]);
        } else if (c === "[") {
          let quote = "";
          for (i++; i < s.length; i++) {
            const ch = s[i];
            if (quote) {
              if (ch === "\\") i++;
              else if (ch === quote) quote = "";
            } else if (ch === '"' || ch === "'") quote = ch;
            else if (ch === "]") break;
          }
          i++;
          r = addSpec(r, [0, 1, 0]);
        } else if (c === ":") {
          const pe = s[i + 1] === ":";
          i += pe ? 2 : 1;
          const name = readIdent().toLowerCase();
          let args = null;
          if (s[i] === "(") {
            const close = matchParen(s, i);
            if (close < 0) throw new Error("paren");
            args = s.slice(i + 1, close);
            i = close + 1;
          }
          if (pe || LEGACY_PE.test(name)) r = addSpec(r, [0, 0, 1]);
          else if (name === "where") void 0;
          else if (name === "is" || name === "not" || name === "has" || name === "matches" || name === "-webkit-any") {
            r = addSpec(r, maxSpec(splitTop(args || "")));
          } else if ((name === "nth-child" || name === "nth-last-child") && args && / of /i.test(args)) {
            r = addSpec(addSpec(r, [0, 1, 0]), maxSpec(splitTop(args.split(/ of /i)[1])));
          } else r = addSpec(r, [0, 1, 0]);
        } else if (c === "*") i++;
        else if (isIdent(c)) {
          readIdent();
          r = addSpec(r, [0, 0, 1]);
        } else i++;
      }
      return r;
    }
    const padSpec = (d) => ":not(#__cd_z)".repeat(d[0]) + ":not(.__cd_z)".repeat(d[1]) + ":not(cd-z)".repeat(d[2]);
    const expandOnce = (sel) => {
      let at = -1;
      scanTop(sel, (c, i) => {
        if (c === ":" && sel[i - 1] !== ":" && /^:is\(/i.test(sel.slice(i, i + 4))) {
          at = i;
          return false;
        }
      });
      if (at < 0) return [sel];
      const open = at + 3;
      const close = matchParen(sel, open);
      if (close < 0) return null;
      const pre = sel.slice(0, at);
      const post = sel.slice(close + 1);
      const args = splitTop(sel.slice(open + 1, close));
      if (!args.length) return null;
      const freeLeft = !pre || /[\s>+~]$/.test(pre);
      const freeRight = !post || /^[\s>+~]/.test(post) || post.startsWith("::");
      const target = maxSpec(args);
      if (args.some(isComplex)) {
        if (!freeLeft) return null;
        if (pre.trim()) {
          if (/[>+~]\s*$/.test(pre)) return null;
          const p = pre.trim();
          if (isComplex(p) || !/^(html|body)(?![\w-])/i.test(p)) return null;
        }
      }
      const out = [];
      for (const arg of args) {
        const s = calcSpec(arg);
        const d = [target[0] - s[0], target[1] - s[1], target[2] - s[2]];
        if (d.some((x) => x < 0)) return null;
        let body = arg;
        if (arg === "*") body = freeLeft && freeRight ? "*" : "";
        else if (!freeLeft && /^[A-Za-z_\-\\*]/.test(arg)) return null;
        if (!body && !pre && !post) body = "*";
        out.push(pre + body + padSpec(d) + post);
      }
      return out;
    };
    const expandAll = (sel) => {
      let list = [sel];
      for (let round = 0; round < 4; round++) {
        const next = [];
        let changed = false;
        for (const s of list) {
          const r = expandOnce(s);
          if (r === null) return null;
          if (r.length !== 1 || r[0] !== s) changed = true;
          next.push(...r);
          if (next.length > MAX_VARIANTS) return null;
        }
        list = next;
        if (!changed) break;
      }
      return list;
    };
    const PE_RE = /::?(before|after|first-line|first-letter|marker|placeholder|selection|backdrop|file-selector-button|-webkit-[\w-]+|highlight\([^)]*\)|part\([^)]*\)|slotted\([^)]*\))/gi;
    const sameMatches = (a, b) => {
      try {
        const x = document.querySelectorAll(a.replace(PE_RE, ""));
        const y = document.querySelectorAll(b.replace(PE_RE, ""));
        if (x.length !== y.length) return false;
        const set = new Set(x);
        for (const el of y) if (!set.has(el)) return false;
        return true;
      } catch {
        return false;
      }
    };

    const optQueue = [];
    const optPending = [];
    let optScheduled = false;
    let optTimer = 0;

    const collectOpt = (container, items) => {
      const rules = container.cssRules;
      if (!rules) return;
      for (let i = 0; i < rules.length; i++) {
        const rule = rules[i];
        if (!rule.selectorText) {
          if (rule.cssRules && rule.cssRules.length) collectOpt(rule, items);
          continue;
        }
        if (rule.cssRules && rule.cssRules.length) continue;
        const sel = rule.selectorText;
        if (/:is\(/i.test(sel) && !sel.includes(":has(") && !hasFocusVisibleHas(sel)) {
          items.push([container, rule]);
        }
      }
    };

    const prepareOptRule = (container, rule) => {
      const idx = Array.prototype.indexOf.call(container.cssRules, rule);
      if (idx < 0) return;
      const sel = rule.selectorText;
      const origCss = blurOrigCss.get(rule) || rule.cssText;
      const items = splitTop(sel);
      const outItems = [];
      for (const it of items) {
        let r = null;
        try {
          r = expandAll(it);
        } catch {
          r = null;
        }
        if (!r) {
          perfStats.isRulesSkipped++;
          return;
        }
        outItems.push(...r);
      }
      if (!outItems.length) return;
      const newSel = [...new Set(outItems)].join(", ");
      if (newSel === sel) return;
      if (!sameMatches(sel, newSel)) {
        perfStats.isRulesFailed++;
        return;
      }
      optPending.push({ container, rule, origCss, newCss: `${newSel} { ${rule.style.cssText} }` });
    };

    const commitOptPending = () => {
      for (let i = 0; i < optPending.length; i++) {
        const item = optPending[i];
        const idx = Array.prototype.indexOf.call(item.container.cssRules, item.rule);
        if (idx < 0) continue;
        try {
          item.container.insertRule(item.newCss, idx + 1);
        } catch {
          perfStats.isRulesFailed++;
          continue;
        }
        item.container.deleteRule(idx);
        const nextRule = item.container.cssRules[idx];
        if (nextRule) optRecords.push({ container: item.container, original: item.origCss, rule: nextRule });
        perfStats.isRulesOptimized++;
      }
      optPending.length = 0;
    };

    const runOptSlice = () => {
      optScheduled = false;
      optTimer = 0;
      if (window.__cdxPatchGen && _bus.gen && window.__cdxPatchGen !== _bus.gen) {
        optQueue.length = 0;
        optPending.length = 0;
        return;
      }
      if (
        (typeof _bus.isInteractionQuiet === "function" && _bus.isInteractionQuiet()) ||
        (typeof _bus.isStyleQuiet === "function" && _bus.isStyleQuiet())
      ) {
        optScheduled = true;
        optTimer = window.setTimeout(runOptSlice, 320);
        return;
      }
      const t0 = performance.now();
      while (optQueue.length) {
        if (performance.now() - t0 > 6) break;
        const [container, rule] = optQueue.shift();
        try {
          prepareOptRule(container, rule);
        } catch {}
      }
      if (optQueue.length) {
        scheduleOpt();
        return;
      }
      if (optPending.length) commitOptPending();
    };

    const scheduleOpt = () => {
      if (optScheduled) return;
      optScheduled = true;
      optTimer = window.setTimeout(runOptSlice, 10);
    };

    const hookedLinks = new WeakSet();
    const linkListeners = [];
    let linkDeferTimer = 0;
    const onLinkLoad = () => {
      if (window.__cdxPatchGen !== _bus.gen) return;
      if (
        (typeof _bus.isInteractionQuiet === "function" && _bus.isInteractionQuiet()) ||
        (typeof _bus.isStyleQuiet === "function" && _bus.isStyleQuiet())
      ) {
        if (linkDeferTimer) window.clearTimeout(linkDeferTimer);
        linkDeferTimer = window.setTimeout(() => {
          linkDeferTimer = 0;
          onLinkLoad();
        }, 280);
        return;
      }
      scanSheets();
    };
    const watchStyleLinks = () => {
      const links = document.querySelectorAll('link[rel="stylesheet"]');
      for (let i = 0; i < links.length; i++) {
        const lk = links[i];
        if (hookedLinks.has(lk)) continue;
        hookedLinks.add(lk);
        lk.addEventListener("load", onLinkLoad, { once: true });
        linkListeners.push(lk);
      }
    };

    const scanSheets = () => {
      if (window.__cdxPatchGen && _bus.gen && window.__cdxPatchGen !== _bus.gen) return;
      if (typeof _bus.isStyleQuiet === "function" && _bus.isStyleQuiet()) {
        if (linkDeferTimer) window.clearTimeout(linkDeferTimer);
        linkDeferTimer = window.setTimeout(() => {
          linkDeferTimer = 0;
          scanSheets();
        }, 280);
        return;
      }
      watchStyleLinks();
      let addedFocus = false;
      for (let i = 0; i < document.styleSheets.length; i++) {
        const sheet = document.styleSheets[i];
        if (sheet.ownerNode && sheet.ownerNode.id === "modelpass-codex-style") continue;
        let rulesLen = 0;
        try {
          rulesLen = sheet.cssRules ? sheet.cssRules.length : 0;
        } catch {
          continue;
        }
        if (rulesLen <= 0) continue;
        if (!seenFocusSheets.has(sheet)) {
          try {
            collectFocus(sheet);
            seenFocusSheets.add(sheet);
            addedFocus = true;
            perfStats.sheetsScanned++;
          } catch {}
        }
        if (!seenOptSheets.has(sheet)) {
          try {
            const items = [];
            collectOpt(sheet, items);
            seenOptSheets.add(sheet);
            for (let k = items.length - 1; k >= 0; k--) optQueue.push(items[k]);
          } catch {}
        }
      }
      if (addedFocus) {
        let rtlParked = 0;
        for (let i = 0; i < rtlRecords.length; i++) {
          const rec = rtlRecords[i];
          if (!rec.parked && swapTo(rec, PLACEHOLDER)) rec.parked = true;
          if (rec.parked) rtlParked++;
        }
        perfStats.rtlRulesParked = rtlParked;
        let gParked = 0;
        for (let i = 0; i < globalInvRecords.length; i++) {
          const rec = globalInvRecords[i];
          if (!rec.parked && swapTo(rec, rec.replacement || PLACEHOLDER)) rec.parked = true;
          if (rec.parked) gParked++;
        }
        perfStats.globalInvalidatorsParked = gParked;
        let tlParked = 0;
        for (let i = 0; i < animTlRecords.length; i++) {
          const rec = animTlRecords[i];
          if (!rec.parked && swapTo(rec, PLACEHOLDER)) rec.parked = true;
          if (rec.parked) tlParked++;
        }
        perfStats.animTimelineParked = tlParked;
        let blurDone = 0;
        for (let i = 0; i < blurRecords.length; i++) {
          const rec = blurRecords[i];
          if (!rec.stripped) {
            try {
              rec.rule.style.setProperty("backdrop-filter", "none", "important");
              rec.rule.style.setProperty("-webkit-backdrop-filter", "none", "important");
              rec.stripped = true;
            } catch {}
          }
          if (rec.stripped) blurDone++;
        }
        perfStats.backdropBlurStripped = blurDone;
        let parked = 0;
        for (let i = 0; i < focusRecords.length; i++) {
          applyFocusRec(focusRecords[i]);
          if (focusRecords[i].state === "pointer") parked++;
        }
        perfStats.focusRulesParked = parked;
      }
      if (optQueue.length) scheduleOpt();
    };

    const markAsyncImages = (root) => {
      const scope = root && root.nodeType === 1 ? root : document;
      if (scope !== document) {
        if (scope.tagName === "IMG") {
          if (scope.getAttribute("decoding") !== "async" && scope.closest && scope.closest("[data-turn-transcript]")) {
            scope.setAttribute("decoding", "async");
            perfStats.asyncImagesMarked++;
          }
          return;
        }
        if (!scope.querySelectorAll) return;
        const inTranscript = Boolean(scope.closest && scope.closest("[data-turn-transcript]"));
        const sel = inTranscript ? 'img:not([decoding="async"])' : '[data-turn-transcript] img:not([decoding="async"])';
        const imgs = scope.querySelectorAll(sel);
        for (let i = 0; i < imgs.length; i++) {
          imgs[i].setAttribute("decoding", "async");
          perfStats.asyncImagesMarked++;
        }
        return;
      }
      const imgs = document.querySelectorAll('[data-turn-transcript] img:not([decoding="async"])');
      for (let i = 0; i < imgs.length; i++) {
        imgs[i].setAttribute("decoding", "async");
        perfStats.asyncImagesMarked++;
      }
    };

    const onKey = (ev) => {
      if (ev.key === "Tab") setMode("keyboard");
    };
    const onPointer = () => setMode("pointer");

    const origDocAdd = document.addEventListener;
    const origDocRem = document.removeEventListener;
    const origDocQS = Document.prototype.querySelector;
    const origElQS = Element.prototype.querySelector;
    const OVERLAY_QS_SEL = '[role="dialog"][data-state="open"]:not([aria-modal="false"]), [role="menu"][data-state="open"], [role="listbox"][data-state="open"]';
    const CODE_BLOCK_SEL = "[data-composer-code-block]";
    let overlayCacheDirty = true;
    let overlayCacheOpen = false;
    let codeBlockCacheDirty = true;
    let codeBlockCacheHas = false;

    const isOverlayOpenFast = () => {
      if (overlayCacheDirty) {
        overlayCacheOpen = Boolean(origDocQS.call(document, OVERLAY_QS_SEL));
        overlayCacheDirty = false;
      }
      return overlayCacheOpen;
    };
    _bus.isOverlayOpen = isOverlayOpenFast;
    _bus.invalidateOverlayCache = () => {
      overlayCacheDirty = true;
    };
    _bus.invalidateCodeBlockCache = () => {
      codeBlockCacheDirty = true;
    };

    let activePmEd = null;
    const onPmFocusIn = (ev) => {
      const t = ev.target;
      activePmEd = t && t.closest ? t.closest(".ProseMirror[contenteditable='true']") : null;
    };
    const onPmFocusOut = (ev) => {
      if (activePmEd && (ev.target === activePmEd || (ev.target && activePmEd.contains(ev.target)))) {
        activePmEd = null;
      }
    };
    let lastPlainEv = null;
    let lastPlainRes = false;
    const isPlainComposerKey = (ev) => {
      if (!ev) return false;
      if (ev === lastPlainEv) return lastPlainRes;
      let res = false;
      if (!ev.ctrlKey && !ev.metaKey && !ev.altKey) {
        const t = ev.target;
        const inPm = Boolean(
          t &&
            ((activePmEd && (t === activePmEd || activePmEd.contains(t))) ||
              (t.closest && t.closest(".ProseMirror[contenteditable='true']")))
        );
        if (inPm) {
          const k = ev.key || "";
          const c = ev.code || "";
          if (
            k !== "Escape" &&
            k !== "Tab" &&
            k !== "Enter" &&
            k !== "/" &&
            k !== "@" &&
            k !== "$" &&
            k !== ">" &&
            k !== ":" &&
            !k.startsWith("Arrow") &&
            c !== "Enter" &&
            c !== "NumpadEnter" &&
            c !== "Escape" &&
            c !== "Tab" &&
            !c.startsWith("Arrow") &&
            !isOverlayOpenFast()
          ) {
            res = k.length === 1 || k === "Backspace" || k === "Delete" || k === "Process" || Boolean(ev.isComposing);
          }
        }
      }
      lastPlainEv = ev;
      lastPlainRes = res;
      return res;
    };
    _bus.isPlainComposerKey = isPlainComposerKey;

    Document.prototype.querySelector = function (sel) {
      if (sel === OVERLAY_QS_SEL && this === document && !isOverlayOpenFast()) {
        perfStats.overlayQsCached++;
        return null;
      }
      return origDocQS.call(this, sel);
    };
    Element.prototype.querySelector = function (sel) {
      if (sel === CODE_BLOCK_SEL) {
        if (codeBlockCacheDirty) {
          codeBlockCacheHas = Boolean(origElQS.call(this, CODE_BLOCK_SEL));
          codeBlockCacheDirty = false;
        }
        if (!codeBlockCacheHas) {
          perfStats.codeBlockQsCached++;
          return null;
        }
      }
      return origElQS.call(this, sel);
    };

    const unwrapSentryFn = (fn) => {
      let cur = fn;
      for (let i = 0; i < 4 && typeof cur === "function" && typeof cur.__sentry_original__ === "function" && cur.__sentry_original__ !== cur; i++) {
        cur = cur.__sentry_original__;
      }
      return cur;
    };
    const origETAdd = EventTarget.prototype.addEventListener;
    const origETRem = EventTarget.prototype.removeEventListener;
    const rawETAdd = window.__cdxRawETAdd || unwrapSentryFn(origETAdd);
    const rawETRem = window.__cdxRawETRem || unwrapSentryFn(origETRem);
    const prebootActive = Boolean(window.__cdxPrebootActive);
    window.__cdxIsPlainKey = isPlainComposerKey;
    const gatedKdMap = new WeakMap();
    const shouldGateGlobalKd = (target, type, fn) => {
      if (type !== "keydown" || typeof fn !== "function") return false;
      if (target !== window && target !== document) return false;
      if (fn.__cdxInternal) return false;
      return true;
    };
    const parseKdMuxOpts = (opts) => {
      if (opts == null || typeof opts === "boolean") {
        return { capture: Boolean(opts), once: false, simple: true };
      }
      if (typeof opts === "object") {
        if (opts.signal || opts.passive) {
          return { capture: Boolean(opts.capture), once: Boolean(opts.once), simple: false };
        }
        return { capture: Boolean(opts.capture), once: Boolean(opts.once), simple: true };
      }
      return { capture: false, once: false, simple: true };
    };
    const makeMuxBucket = (target, capture) => {
      const bucket = { target, capture, list: [], installed: false, dispatch: null };
      bucket.dispatch = function (ev) {
        if (isPlainComposerKey(ev)) {
          perfStats.typingListenersGated += bucket.list.length;
          return;
        }
        const snap = bucket.list.slice();
        if (!snap.length) return;
        let stoppedImm = false;
        const origStopImm = ev.stopImmediatePropagation;
        const hadOwnStopImm = Object.prototype.hasOwnProperty.call(ev, "stopImmediatePropagation");
        ev.stopImmediatePropagation = function () {
          stoppedImm = true;
          return origStopImm.call(this);
        };
        try {
          for (let i = 0; i < snap.length; i++) {
            if (stoppedImm) break;
            const it = snap[i];
            const idx = bucket.list.indexOf(it);
            if (idx < 0) continue;
            if (it.once) bucket.list.splice(idx, 1);
            try {
              it.raw.call(bucket.target, ev);
            } catch (err) {
              if (typeof reportError === "function") reportError(err);
            }
          }
        } finally {
          if (hadOwnStopImm) ev.stopImmediatePropagation = origStopImm;
          else delete ev.stopImmediatePropagation;
        }
      };
      bucket.dispatch.__cdxInternal = true;
      return bucket;
    };
    const localMuxBuckets = [
      makeMuxBucket(window, true),
      makeMuxBucket(window, false),
      makeMuxBucket(document, true),
      makeMuxBucket(document, false)
    ];
    const pickMuxBucket = (target, capture) => {
      if (target === window) return capture ? localMuxBuckets[0] : localMuxBuckets[1];
      if (target === document) return capture ? localMuxBuckets[2] : localMuxBuckets[3];
      return null;
    };
    const localMuxAdd = (target, origFn, cleanFn, opts) => {
      const p = parseKdMuxOpts(opts);
      if (!p.simple) return false;
      const b = pickMuxBucket(target, p.capture);
      if (!b) return false;
      for (let i = 0; i < b.list.length; i++) {
        if (b.list[i].raw === cleanFn || b.list[i].orig === origFn) return true;
      }
      b.list.push({ orig: origFn, raw: cleanFn, once: p.once });
      if (!b.installed) {
        b.installed = true;
        rawETAdd.call(b.target, "keydown", b.dispatch, b.capture);
      }
      return true;
    };
    const localMuxRem = (target, origFn, cleanFn, opts) => {
      const cap = typeof opts === "boolean" ? opts : Boolean(opts && opts.capture);
      const b = pickMuxBucket(target, cap);
      if (!b) return false;
      let removed = false;
      for (let i = b.list.length - 1; i >= 0; i--) {
        if (b.list[i].orig === origFn || b.list[i].raw === cleanFn) {
          b.list.splice(i, 1);
          removed = true;
        }
      }
      return removed;
    };
    const wrapGlobalKd = (fn) => {
      let w = gatedKdMap.get(fn);
      if (!w) {
        w = function (ev) {
          if (isPlainComposerKey(ev)) {
            perfStats.typingListenersGated++;
            return;
          }
          return fn.call(this, ev);
        };
        gatedKdMap.set(fn, w);
      }
      return w;
    };
    const sentryOverPreboot = Boolean(prebootActive && origETAdd && origETAdd.__sentry_original__);
    if (!prebootActive) {
      EventTarget.prototype.addEventListener = function (type, fn, opts) {
        const cleanFn = unwrapSentryFn(fn);
        if (shouldGateGlobalKd(this, type, cleanFn)) {
          if (localMuxAdd(this, fn, cleanFn, opts)) return;
          return rawETAdd.call(this, type, wrapGlobalKd(cleanFn), opts);
        }
        return rawETAdd.call(this, type, cleanFn, opts);
      };
      EventTarget.prototype.removeEventListener = function (type, fn, opts) {
        const cleanFn = unwrapSentryFn(fn);
        if (type === "keydown" && (this === window || this === document)) {
          localMuxRem(this, fn, cleanFn, opts);
        }
        const w = typeof cleanFn === "function" ? gatedKdMap.get(cleanFn) : null;
        if (w) rawETRem.call(this, type, w, opts);
        if (cleanFn !== fn) rawETRem.call(this, type, cleanFn, opts);
        return origETRem.call(this, type, fn, opts);
      };
    } else if (sentryOverPreboot) {
      EventTarget.prototype.addEventListener = origETAdd.__sentry_original__;
    }

    const activeOncePtr = { pointerdown: new WeakSet(), pointermove: new WeakSet() };
    const wrappedOncePtr = { pointerdown: new WeakMap(), pointermove: new WeakMap() };
    const isOnceCapturePtr = (type, fn, opts) =>
      (type === "pointerdown" || type === "pointermove") &&
      typeof fn === "function" &&
      Boolean(opts && typeof opts === "object" && opts.once && opts.capture);
    document.addEventListener = function (type, fn, opts) {
      if (isOnceCapturePtr(type, fn, opts)) {
        const set = activeOncePtr[type];
        if (set.has(fn)) {
          perfStats.dedupedPointerListeners++;
          return;
        }
        set.add(fn);
        let w = wrappedOncePtr[type].get(fn);
        if (!w) {
          w = function (ev) {
            set.delete(fn);
            return fn.call(this, ev);
          };
          wrappedOncePtr[type].set(fn, w);
        }
        return rawETAdd.call(this, type, w, opts);
      }
      const cleanFn = unwrapSentryFn(fn);
      if (shouldGateGlobalKd(this, type, cleanFn)) {
        if (prebootActive && typeof window.__cdxPrebootMuxAdd === "function") {
          if (window.__cdxPrebootMuxAdd(this, fn, cleanFn, opts)) return;
        } else if (localMuxAdd(this, fn, cleanFn, opts)) {
          return;
        }
        return rawETAdd.call(this, type, wrapGlobalKd(cleanFn), opts);
      }
      return rawETAdd.call(this, type, cleanFn, opts);
    };
    document.removeEventListener = function (type, fn, opts) {
      if ((type === "pointerdown" || type === "pointermove") && typeof fn === "function") {
        activeOncePtr[type].delete(fn);
        const w = wrappedOncePtr[type].get(fn);
        if (w) return rawETRem.call(this, type, w, opts);
      }
      const cleanFn = unwrapSentryFn(fn);
      if (type === "keydown") {
        if (prebootActive && typeof window.__cdxPrebootMuxRem === "function") {
          window.__cdxPrebootMuxRem(this, fn, cleanFn, opts);
        } else {
          localMuxRem(this, fn, cleanFn, opts);
        }
      }
      const gw = typeof cleanFn === "function" ? gatedKdMap.get(cleanFn) : null;
      if (gw) rawETRem.call(this, type, gw, opts);
      if (cleanFn !== fn) rawETRem.call(this, type, cleanFn, opts);
      return origDocRem.call(this, type, fn, opts);
    };

    const appRootEl = document.getElementById("root") || document.body;
    const stopPlainTypingBubble = (ev) => {
      if (ev.type === "input") {
        const t = ev.target;
        if (t && t.closest && t.closest(".ProseMirror[contenteditable='true']") && !isOverlayOpenFast()) {
          ev.stopPropagation();
        }
        return;
      }
      if (isPlainComposerKey(ev)) {
        ev.stopPropagation();
      }
    };
    stopPlainTypingBubble.__cdxInternal = true;
    const onGlobalOverlayInvalidate = () => {
      overlayCacheDirty = true;
    };
    onGlobalOverlayInvalidate.__cdxInternal = true;
    if (appRootEl) {
      rawETAdd.call(appRootEl, "keydown", stopPlainTypingBubble, false);
      rawETAdd.call(appRootEl, "keyup", stopPlainTypingBubble, false);
      rawETAdd.call(appRootEl, "keypress", stopPlainTypingBubble, false);
      rawETAdd.call(appRootEl, "input", stopPlainTypingBubble, false);
    }
    rawETAdd.call(document, "pointerdown", onGlobalOverlayInvalidate, { capture: true, passive: true });
    rawETAdd.call(document, "focusin", onPmFocusIn, { capture: true, passive: true });
    rawETAdd.call(document, "focusout", onPmFocusOut, { capture: true, passive: true });
    onKey.__cdxInternal = true;

    const origElAnimate = Element.prototype.animate;
    if (typeof origElAnimate === "function") {
      Element.prototype.animate = function (keyframes, options) {
        if (
          Array.isArray(keyframes) &&
          keyframes.length === 2 &&
          keyframes[0] &&
          keyframes[1] &&
          "height" in keyframes[0] &&
          "height" in keyframes[1] &&
          Object.keys(keyframes[0]).length === 1 &&
          Object.keys(keyframes[1]).length === 1 &&
          this &&
          ((this.matches &&
            this.matches("[data-composer-body], .AnimateBodyHeight-xUmoaD, .InterpolateBodyHeight-Zv4Pa4")) ||
            (this.closest &&
              this.closest("[data-composer-layout], [data-composer-body], [data-thread-scroll-footer], [data-composer-rail]")))
        ) {
          perfStats.heightAnimsSkipped++;
          const nextOpts = typeof options === "object" && options !== null ? Object.assign({}, options, { duration: 0 }) : 0;
          return origElAnimate.call(this, keyframes, nextOpts);
        }
        return origElAnimate.call(this, keyframes, options);
      };
    }

    scanSheets();
    setMode("pointer");
    markAsyncImages(document);

    window.addEventListener("keydown", onKey, true);
    window.addEventListener("pointerdown", onPointer, { capture: true, passive: true });
    _bus.styleHandlers.push(scanSheets);
    _bus.visHandlers.push(scanSheets);
    _bus.slowTicks.push(() => {
      if (typeof _bus.isInteractionQuiet === "function" && _bus.isInteractionQuiet()) return;
      scanSheets();
    });
    _bus.markAsyncImages = markAsyncImages;
    const perfBootTimers = [];
    const runBootScan = () => {
      if (_bus.gen !== window.__cdxPatchGen) return;
      if (typeof _bus.isInteractionQuiet === "function" && _bus.isInteractionQuiet()) {
        perfBootTimers.push(window.setTimeout(runBootScan, 300));
        return;
      }
      scanSheets();
    };
    perfBootTimers.push(
      window.setTimeout(runBootScan, 280),
      window.setTimeout(runBootScan, 900),
      window.setTimeout(runBootScan, 2000),
      window.setTimeout(runBootScan, 3500)
    );

    onClean(() => {
      for (let i = 0; i < perfBootTimers.length; i++) window.clearTimeout(perfBootTimers[i]);
      perfBootTimers.length = 0;
      if (linkDeferTimer) window.clearTimeout(linkDeferTimer);
      if (optTimer) window.clearTimeout(optTimer);
      optScheduled = false;
      optQueue.length = 0;
      optPending.length = 0;
      for (let i = 0; i < linkListeners.length; i++) {
        try {
          linkListeners[i].removeEventListener("load", onLinkLoad);
        } catch {}
      }
      linkListeners.length = 0;
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("pointerdown", onPointer, true);
      if (appRootEl) {
        rawETRem.call(appRootEl, "keydown", stopPlainTypingBubble, false);
        rawETRem.call(appRootEl, "keyup", stopPlainTypingBubble, false);
        rawETRem.call(appRootEl, "keypress", stopPlainTypingBubble, false);
        rawETRem.call(appRootEl, "input", stopPlainTypingBubble, false);
      }
      rawETRem.call(document, "pointerdown", onGlobalOverlayInvalidate, true);
      rawETRem.call(document, "focusin", onPmFocusIn, true);
      rawETRem.call(document, "focusout", onPmFocusOut, true);
      activePmEd = null;
      lastPlainEv = null;
      try {
        delete window.__cdxIsPlainKey;
        Document.prototype.querySelector = origDocQS;
        Element.prototype.querySelector = origElQS;
        if (typeof origElAnimate === "function") Element.prototype.animate = origElAnimate;
        if (!prebootActive || sentryOverPreboot) {
          EventTarget.prototype.addEventListener = origETAdd;
          EventTarget.prototype.removeEventListener = origETRem;
        }
        document.addEventListener = origDocAdd;
        document.removeEventListener = origDocRem;
        for (let i = 0; i < localMuxBuckets.length; i++) {
          const b = localMuxBuckets[i];
          if (b.installed) {
            rawETRem.call(b.target, "keydown", b.dispatch, b.capture);
            b.installed = false;
          }
          for (let j = 0; j < b.list.length; j++) {
            const it = b.list[j];
            rawETAdd.call(b.target, "keydown", it.raw, it.once ? { capture: b.capture, once: true } : b.capture);
          }
          b.list.length = 0;
        }
      } catch {}
      setMode("keyboard");
      for (let i = optRecords.length - 1; i >= 0; i--) {
        swapTo(optRecords[i], optRecords[i].original);
      }
      optRecords.length = 0;
      for (let i = blurRecords.length - 1; i >= 0; i--) {
        const rec = blurRecords[i];
        if (!rec.stripped) continue;
        try {
          if (rec.bf) rec.rule.style.setProperty("backdrop-filter", rec.bf, rec.bfPrio || "");
          else rec.rule.style.removeProperty("backdrop-filter");
          if (rec.wbf) rec.rule.style.setProperty("-webkit-backdrop-filter", rec.wbf, rec.wbfPrio || "");
          else rec.rule.style.removeProperty("-webkit-backdrop-filter");
        } catch {}
      }
      blurRecords.length = 0;
      for (let i = animTlRecords.length - 1; i >= 0; i--) {
        if (animTlRecords[i].parked) swapTo(animTlRecords[i], animTlRecords[i].original);
      }
      animTlRecords.length = 0;
      for (let i = rtlRecords.length - 1; i >= 0; i--) {
        if (rtlRecords[i].parked) swapTo(rtlRecords[i], rtlRecords[i].original);
      }
      rtlRecords.length = 0;
      for (let i = globalInvRecords.length - 1; i >= 0; i--) {
        if (globalInvRecords[i].parked) swapTo(globalInvRecords[i], globalInvRecords[i].original);
      }
      globalInvRecords.length = 0;
      _rootEl.removeAttribute("data-cd-input");
      try {
        delete window.__cdxPerfStats;
        delete window.__cdSelOpt;
      } catch {}
    });
  })();

/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  (function initShellAndSidebar() {
    let sidebarRO = null;
    let menubarRow = null;
    let trackedSidebar = null;
    let lastSidebarW = 0;
    let optTimer = 0;
    let pressingRow = null;
    let pressingPointerId = null;
    let pressStartX = 0;
    let pressStartY = 0;
    let suppressClickTarget = null;
    let suppressClickUntil = 0;
    let inInstantPress = false;

    const isPointerInside = (el, ev) => {
      if (!el || !el.isConnected) return false;
      if (ev.clientX !== 0 || ev.clientY !== 0) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          return ev.clientX >= r.left - 2 && ev.clientX <= r.right + 2 && ev.clientY >= r.top - 2 && ev.clientY <= r.bottom + 2;
        }
      }
      return Boolean(ev.target && el.contains && el.contains(ev.target));
    };

    const clearOptOnly = () => {
      if (optTimer) {
        window.clearTimeout(optTimer);
        optTimer = 0;
      }
      document.querySelectorAll('[data-cd-opt-sel="1"], [data-cd-opt-desel="1"]').forEach((el) => {
        el.removeAttribute("data-cd-opt-sel");
        el.removeAttribute("data-cd-opt-desel");
      });
    };

    const clearPressState = () => {
      document.removeEventListener("pointermove", onRowPressMove, true);
      document.removeEventListener("pointerup", onRowPressUp, true);
      document.removeEventListener("pointercancel", onRowPressCancel, true);
      window.removeEventListener("blur", onRowPressCancel);
      if (pressingRow && pressingRow.hasAttribute("data-cd-pressing")) {
        pressingRow.removeAttribute("data-cd-pressing");
      }
      pressingRow = null;
      pressingPointerId = null;
      document.querySelectorAll('[data-cd-pressing="1"]').forEach((el) => el.removeAttribute("data-cd-pressing"));
    };

    const clearOptState = () => {
      clearPressState();
      clearOptOnly();
    };

    const findMenubarRow = () => {
      const mb = document.querySelector('[data-app-shell-frame] [role="menubar"]');
      if (!mb) return null;
      let el = mb.parentElement;
      const frame = document.querySelector("[data-app-shell-frame]");
      while (el && el.parentElement && el.parentElement !== frame) {
        el = el.parentElement;
      }
      return el && el.parentElement === frame ? el : null;
    };

    const syncSidebarWidth = (roEntries) => {
      const sb = trackedSidebar && trackedSidebar.isConnected ? trackedSidebar : document.querySelector("aside.app-shell-left-panel");
      const frame = document.querySelector("[data-app-shell-frame]");
      const isClosed = frame && frame.getAttribute("data-app-shell-sidebar-open") === "false";
      if (isClosed) {
        if (_rootEl.getAttribute("data-app-shell-sidebar-closed") !== "1") _rootEl.setAttribute("data-app-shell-sidebar-closed", "1");
      } else if (_rootEl.hasAttribute("data-app-shell-sidebar-closed")) {
        _rootEl.removeAttribute("data-app-shell-sidebar-closed");
      }
      let w = lastSidebarW;
      if (Array.isArray(roEntries) && roEntries[0] && roEntries[0].contentRect) {
        w = Math.round(roEntries[0].contentRect.width);
        if (w >= 160 && w <= 480) lastSidebarW = w;
      } else if (!w && sb) {
        w = sb.offsetWidth || 260;
        if (w >= 160 && w <= 480) lastSidebarW = w;
      }
      if (!w) w = 260;
      if (w >= 160 && w <= 480) {
        const val = w + "px";
        if (menubarRow && menubarRow.isConnected && menubarRow.style.getPropertyValue("--cd-sidebar-w") !== val) {
          menubarRow.style.setProperty("--cd-sidebar-w", val);
        }
        const mainPanes = document.querySelectorAll('[data-app-shell-main-pane="true"]');
        for (let i = 0; i < mainPanes.length; i++) {
          if (mainPanes[i].style.getPropertyValue("--cd-sidebar-w") !== val) {
            mainPanes[i].style.setProperty("--cd-sidebar-w", val);
          }
        }
      }
    };

    const syncSidebarFooter = () => {
      const root = document.querySelector("[data-sidebar-navigation-root]");
      if (!root) return;
      const prof =
        root.querySelector('button[aria-label="Open profile menu"]') ||
        root.querySelector('.shrink-0.z-20 button[aria-haspopup="menu"]');
      if (!prof) return;
      let cur = prof.parentElement;
      let footer = null;
      while (cur && cur !== root) {
        if (cur.classList && cur.classList.contains("shrink-0") && cur.classList.contains("z-20")) {
          footer = cur;
          break;
        }
        cur = cur.parentElement;
      }
      if (!footer) {
        cur = prof.parentElement;
        while (cur && cur.parentElement && cur.parentElement !== root && !cur.parentElement.classList.contains("contents")) {
          cur = cur.parentElement;
        }
        footer = cur;
      }
      if (footer && footer.getAttribute("data-cd-sb-footer") !== "1") {
        footer.setAttribute("data-cd-sb-footer", "1");
      }
    };

    const spinMarkedRows = new Set();
    const syncSidebarSpinRows = () => {
      const sb = trackedSidebar && trackedSidebar.isConnected ? trackedSidebar : document.querySelector("aside.app-shell-left-panel");
      const nextActive = new Set();
      if (sb) {
        const spinners = sb.querySelectorAll(".LoadingIndicator-w0ICuC, .animate-spin, [data-loading-indicator]");
        for (let i = 0; i < spinners.length; i++) {
          const row = spinners[i].closest("[data-app-action-sidebar-thread-row], [data-sidebar-archive-chatgpt-id]");
          if (row) nextActive.add(row);
        }
      }
      for (const row of [...spinMarkedRows]) {
        if (!row.isConnected || !nextActive.has(row)) {
          if (row.isConnected && row.hasAttribute("data-cd-sb-spin")) row.removeAttribute("data-cd-sb-spin");
          spinMarkedRows.delete(row);
        }
      }
      for (const row of nextActive) {
        if (row.getAttribute("data-cd-sb-spin") !== "1") row.setAttribute("data-cd-sb-spin", "1");
        spinMarkedRows.add(row);
      }
    };

    const syncShell = () => {
      const os = _rootEl.getAttribute("data-codex-os") || _rootEl.getAttribute("data-cd-os") || "";
      const row = findMenubarRow();
      if (row && row !== menubarRow) {
        if (menubarRow && menubarRow.isConnected) menubarRow.removeAttribute("data-cd-menubar-row");
        menubarRow = row;
        menubarRow.setAttribute("data-cd-menubar-row", "1");
      }
      const wantSingle = (os === "win32" || os === "win") && Boolean(menubarRow) && window.innerWidth >= 980;
      const wantAttr = wantSingle ? "1" : "0";
      if (_rootEl.getAttribute("data-cd-singlebar") !== wantAttr) {
        _rootEl.setAttribute("data-cd-singlebar", wantAttr);
      }
      const sb = document.querySelector("aside.app-shell-left-panel");
      if (sb && sb !== trackedSidebar) {
        if (sidebarRO) sidebarRO.disconnect();
        trackedSidebar = sb;
        if (typeof ResizeObserver === "function") {
          sidebarRO = new ResizeObserver(syncSidebarWidth);
          sidebarRO.observe(sb);
        }
      }
      syncSidebarWidth();
      syncSidebarFooter();
      syncSidebarSpinRows();

      const settingsEl = document.querySelector("[data-settings-panel], [data-settings-panel-slug]");
      const isSettings = Boolean(settingsEl && (typeof _bus.isAttrVisible === "function" ? _bus.isAttrVisible(settingsEl) : settingsEl.offsetWidth > 0));
      if (isSettings) {
        if (_rootEl.getAttribute("data-cd-settings-page") !== "1") _rootEl.setAttribute("data-cd-settings-page", "1");
      } else if (_rootEl.hasAttribute("data-cd-settings-page")) {
        _rootEl.removeAttribute("data-cd-settings-page");
      }

      const activePage = _bus.getActivePage();
      const isHome = !isSettings && Boolean(
        activePage &&
          ((activePage.getAttribute && activePage.getAttribute("data-rail-home-surface") === "home") ||
            (activePage.querySelector &&
              activePage.querySelector('.HomeComposer-Qhi6gi, [style*="--vt-splash-screen-headline"], [data-home-feed-viewport], .dream-home')))
      );
      if (isHome) {
        if (_rootEl.getAttribute("data-cd-home-page") !== "1") _rootEl.setAttribute("data-cd-home-page", "1");
      } else if (_rootEl.hasAttribute("data-cd-home-page")) {
        _rootEl.removeAttribute("data-cd-home-page");
      }
      if (typeof _bus.syncOddWidth === "function") _bus.syncOddWidth();

      const activeRow = document.querySelector(
        '[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-active="true"], [data-sidebar-archive-chatgpt-id][aria-current="page"]'
      );
      if (activeRow) {
        const optSel = document.querySelector('[data-cd-opt-sel="1"]');
        if (optSel && optSel === activeRow) clearOptOnly();
      }
    };

    function onRowPressMove(ev) {
      if (!pressingRow) return;
      if (pressingPointerId !== null && ev.pointerId !== undefined && ev.pointerId !== pressingPointerId) return;
      const moved = Math.hypot(ev.clientX - pressStartX, ev.clientY - pressStartY);
      if (moved > 8) {
        clearPressState();
        return;
      }
      if (isPointerInside(pressingRow, ev)) {
        if (pressingRow.getAttribute("data-cd-pressing") !== "1") pressingRow.setAttribute("data-cd-pressing", "1");
      } else if (pressingRow.hasAttribute("data-cd-pressing")) {
        pressingRow.removeAttribute("data-cd-pressing");
      }
    }

    function onRowPressCancel(ev) {
      if (ev && ev.type === "pointercancel" && pressingPointerId !== null && ev.pointerId !== undefined && ev.pointerId !== pressingPointerId) {
        return;
      }
      clearPressState();
    }

    function onRowPressUp(ev) {
      if (!pressingRow) {
        clearPressState();
        return;
      }
      if (pressingPointerId !== null && ev.pointerId !== undefined && ev.pointerId !== pressingPointerId) return;
      const row = pressingRow;
      const commit = ev.button === 0 && isPointerInside(row, ev);
      clearPressState();
      if (!commit || !row.isConnected) {
        if (!commit && row.isConnected) {
          suppressClickTarget = row;
          suppressClickUntil = performance.now() + 400;
        }
        return;
      }

      clearOptOnly();
      const prev = document.querySelector(
        '[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-active="true"], [data-sidebar-archive-chatgpt-id][aria-current="page"]'
      );
      if (prev && prev !== row) prev.setAttribute("data-cd-opt-desel", "1");
      row.setAttribute("data-cd-opt-sel", "1");
      optTimer = window.setTimeout(clearOptOnly, 560);
      if (typeof _bus.beginSwitch === "function") {
        let tid = row.getAttribute("data-app-action-sidebar-thread-id") || "";
        if (tid.startsWith("local:")) tid = tid.slice(6);
        if (!tid) {
          const cid = row.getAttribute("data-sidebar-archive-chatgpt-id") || "";
          if (cid) tid = "cloud:" + cid;
        }
        _bus.beginSwitch(tid);
      }
      suppressClickTarget = row;
      suppressClickUntil = performance.now() + 560;
      if (row.isConnected) {
        const hit = row.querySelector('[data-thread-title-trigger], a[href]') || row;
        inInstantPress = true;
        try {
          hit.click();
        } finally {
          inInstantPress = false;
        }
      }
    }

    const onPointerDown = (ev) => {
      if (inInstantPress || ev.defaultPrevented || ev.button !== 0 || ev.isPrimary === false || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) {
        return;
      }
      const t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest('input, textarea, [contenteditable="true"], [role="menu"], [role="menuitem"]')) return;

      const discBtn = t.closest("[data-turn-disclosure-button]");
      if (discBtn && !discBtn.disabled) {
        suppressClickTarget = discBtn;
        suppressClickUntil = performance.now() + 420;
        inInstantPress = true;
        try {
          discBtn.click();
        } finally {
          inInstantPress = false;
        }
        return;
      }

      const row = t.closest("[data-app-action-sidebar-thread-row], [data-sidebar-archive-chatgpt-id]");
      if (row) {
        const innerBtn = t.closest("button");
        if (innerBtn && innerBtn !== row && !innerBtn.hasAttribute("data-thread-title-trigger")) return;
        if (row.getAttribute("data-app-action-sidebar-thread-active") === "true" || row.getAttribute("aria-current") === "page") return;
        const ae = document.activeElement;
        if (ae && ae.blur && ae.closest && ae.closest("[data-app-shell-main-pane]")) ae.blur();
        clearPressState();
        pressingRow = row;
        pressingPointerId = ev.pointerId !== undefined ? ev.pointerId : null;
        pressStartX = ev.clientX;
        pressStartY = ev.clientY;
        row.setAttribute("data-cd-pressing", "1");
        document.addEventListener("pointermove", onRowPressMove, true);
        document.addEventListener("pointerup", onRowPressUp, true);
        document.addEventListener("pointercancel", onRowPressCancel, true);
        window.addEventListener("blur", onRowPressCancel);
        return;
      }
    };

    const onSuppressDupClick = (ev) => {
      if (inInstantPress) return;
      if (!suppressClickTarget || performance.now() > suppressClickUntil) {
        suppressClickTarget = null;
        return;
      }
      const t = ev.target;
      if (t === suppressClickTarget || (t && suppressClickTarget.contains && suppressClickTarget.contains(t))) {
        suppressClickTarget = null;
        ev.preventDefault();
        ev.stopImmediatePropagation();
      }
    };

    const onKeyDown = (ev) => {
      if (ev.defaultPrevented || ev.key !== "/" || ev.ctrlKey || ev.metaKey || ev.altKey || ev.isComposing || ev.keyCode === 229) return;
      const ae = document.activeElement;
      if (
        ae &&
        (ae.tagName === "INPUT" ||
          ae.tagName === "TEXTAREA" ||
          ae.isContentEditable ||
          (ae.closest && ae.closest('[contenteditable="true"], [role="dialog"], [role="menu"], [role="listbox"]')))
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"], [role="menu"], [role="listbox"]')) return;
      const eds = document.querySelectorAll('[data-composer-input] .ProseMirror, [data-composer-input] [contenteditable="true"]');
      for (let i = 0; i < eds.length; i++) {
        if (eds[i].getBoundingClientRect().width > 0) {
          ev.preventDefault();
          eds[i].focus();
          return;
        }
      }
    };

    const onDragOver = (ev) => {
      if (!ev.dataTransfer || !Array.from(ev.dataTransfer.types || []).includes("Files")) return;
      const body = ev.target && ev.target.closest && ev.target.closest("[data-composer-body]");
      if (body && body.getAttribute("data-cd-drag-over") !== "1") body.setAttribute("data-cd-drag-over", "1");
    };

    const onDragClear = (ev) => {
      if (ev.type === "dragleave" && ev.relatedTarget) {
        const body = ev.target && ev.target.closest && ev.target.closest("[data-composer-body]");
        if (body && body.contains(ev.relatedTarget)) return;
      }
      document.querySelectorAll('[data-cd-drag-over="1"]').forEach((el) => el.removeAttribute("data-cd-drag-over"));
    };

    let resizeTimer = 0;
    const onResize = () => {
      if (resizeTimer) return;
      resizeTimer = window.setTimeout(() => {
        resizeTimer = 0;
        const frame = document.querySelector("[data-app-shell-frame]");
        if (!frame || frame.getAttribute("data-app-shell-sidebar-open") !== "false") lastSidebarW = 0;
        syncShell();
        if (typeof _bus.composerKick === "function") _bus.composerKick();
      }, 80);
    };

    onKeyDown.__cdxInternal = true;
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("click", onSuppressDupClick, true);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("dragenter", onDragOver, true);
    document.addEventListener("dragleave", onDragClear, true);
    document.addEventListener("drop", onDragClear, true);
    window.addEventListener("resize", onResize, { passive: true });

    _bus.shellKick = syncShell;
    _bus.slowTicks.push(syncShell);
    syncShell();
    const bootSync = () => {
      syncShell();
      if (typeof _bus.composerKick === "function") _bus.composerKick();
    };
    const bootTimers = [
      window.setTimeout(bootSync, 160),
      window.setTimeout(bootSync, 550),
      window.setTimeout(bootSync, 1400),
      window.setTimeout(bootSync, 2600),
      window.setTimeout(bootSync, 4000)
    ];

    onClean(() => {
      for (let i = 0; i < bootTimers.length; i++) window.clearTimeout(bootTimers[i]);
      if (sidebarRO) sidebarRO.disconnect();
      if (resizeTimer) window.clearTimeout(resizeTimer);
      spinMarkedRows.clear();
      clearOptState();
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("click", onSuppressDupClick, true);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("dragenter", onDragOver, true);
      document.removeEventListener("dragleave", onDragClear, true);
      document.removeEventListener("drop", onDragClear, true);
      window.removeEventListener("resize", onResize);
      document.querySelectorAll('[data-cd-menubar-row="1"]').forEach((el) => {
        el.removeAttribute("data-cd-menubar-row");
        el.style.removeProperty("--cd-sidebar-w");
      });
      document.querySelectorAll('[data-app-shell-main-pane="true"]').forEach((mp) => mp.style.removeProperty("--cd-sidebar-w"));
      _rootEl.removeAttribute("data-cd-singlebar");
      _rootEl.removeAttribute("data-cd-home-page");
      _rootEl.removeAttribute("data-cd-settings-page");
      _rootEl.removeAttribute("data-app-shell-sidebar-closed");
      document.querySelectorAll('[data-cd-drag-over="1"], [data-cd-sb-spin="1"], [data-cd-sb-footer="1"]').forEach((el) => {
        el.removeAttribute("data-cd-drag-over");
        el.removeAttribute("data-cd-sb-spin");
        el.removeAttribute("data-cd-sb-footer");
      });
    });
  })();

/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  (function initComposerAndPaste() {
    const PASTE_CHAR_MIN = 1200;
    const PASTE_LINE_MIN = 28;
    const docsByKey = new Map();
    let docSeq = 1;
    let activeModal = null;

    const PASTE_I18N = {
      en: {
        lines: "{n} lines",
        title: "{name} ({n} lines · {size})",
        putBack: "Edit in composer",
        copy: "Copy",
        copied: "Copied ✓",
        download: "Download .txt",
        close: "Close",
        sendQueued: "Send pasted text"
      },
      "zh-CN": {
        lines: "{n} 行",
        title: "{name}（{n} 行 · {size}）",
        putBack: "放回输入框编辑",
        copy: "复制",
        copied: "已复制 ✓",
        download: "下载 .txt",
        close: "关闭",
        sendQueued: "发送已粘贴内容"
      },
      "zh-TW": {
        lines: "{n} 行",
        title: "{name}（{n} 行 · {size}）",
        putBack: "放回輸入框編輯",
        copy: "複製",
        copied: "已複製 ✓",
        download: "下載 .txt",
        close: "關閉",
        sendQueued: "傳送已貼上內容"
      },
      ja: {
        lines: "{n} 行",
        title: "{name}（{n} 行 · {size}）",
        putBack: "入力欄に戻して編集",
        copy: "コピー",
        copied: "コピー済み ✓",
        download: ".txt を保存",
        close: "閉じる",
        sendQueued: "貼り付け内容を送信"
      },
      ko: {
        lines: "{n}줄",
        title: "{name} ({n}줄 · {size})",
        putBack: "입력창으로 되돌리기",
        copy: "복사",
        copied: "복사됨 ✓",
        download: ".txt 다운로드",
        close: "닫기",
        sendQueued: "붙여넣은 내용 보내기"
      }
    };

    const tr = (key, vars) => {
      const dict = PASTE_I18N[_bus.getLocale()] || PASTE_I18N.en;
      let raw = dict[key] || PASTE_I18N.en[key] || key;
      if (vars && typeof vars === "object") {
        for (const k in vars) raw = raw.replace("{" + k + "}", String(vars[k]));
      }
      return raw;
    };

    const MAX_DOC_BUCKETS = 20;
    const VOICE_BTN_RE = /voice|dictat|语音|語音|音声|음성|sprache|voix|voz|голос/i;
    let skipInternalPaste = false;

    const getBucketKey = () => _bus.getActiveThreadId() || "home";

    const getDocs = (k) => {
      let arr = docsByKey.get(k);
      if (!arr) {
        arr = [];
        docsByKey.set(k, arr);
        while (docsByKey.size > MAX_DOC_BUCKETS) {
          const oldest = docsByKey.keys().next().value;
          if (oldest === k) break;
          docsByKey.delete(oldest);
        }
      }
      return arr;
    };

    const closeModal = () => {
      if (activeModal && activeModal.isConnected) activeModal.remove();
      activeModal = null;
    };
    _bus.closePasteModal = closeModal;

    const insertPlainTextSafely = (ed, text, atEnd) => {
      if (!ed || !text) return false;
      ed.focus();
      const beforeLen = (ed.textContent || "").length;
      try {
        const sel = window.getSelection();
        if (sel) {
          const range = document.createRange();
          const targetNode = atEnd ? ed.lastElementChild || ed : ed.firstElementChild || ed;
          range.selectNodeContents(targetNode);
          range.collapse(!atEnd);
          sel.removeAllRanges();
          sel.addRange(range);
        }
        if (document.execCommand("insertText", false, text) && (ed.textContent || "").length > beforeLen) {
          return true;
        }
      } catch {}
      try {
        const dt = new DataTransfer();
        dt.setData("text/plain", text);
        skipInternalPaste = true;
        try {
          ed.dispatchEvent(new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData: dt }));
        } finally {
          skipInternalPaste = false;
        }
        if ((ed.textContent || "").length > beforeLen) return true;
      } catch {}
      return false;
    };

    const openDocModal = (bucketKey, doc, body) => {
      closeModal();
      const backdrop = document.createElement("div");
      backdrop.className = "cd-txt-modal-backdrop";
      backdrop.setAttribute("data-cdx-ui", "1");

      const modal = document.createElement("div");
      modal.className = "cd-txt-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");

      const hd = document.createElement("div");
      hd.className = "cd-txt-modal-hd";
      const title = document.createElement("div");
      title.className = "cd-txt-modal-title";
      title.textContent = tr("title", { name: doc.fileName, n: doc.lines, size: doc.size });
      hd.appendChild(title);

      const pre = document.createElement("pre");
      pre.className = "cd-txt-modal-pre";
      pre.textContent = doc.text;

      const ft = document.createElement("div");
      ft.className = "cd-txt-modal-ft";

      const btnPutBack = document.createElement("button");
      btnPutBack.type = "button";
      btnPutBack.className = "cd-txt-modal-btn";
      btnPutBack.textContent = tr("putBack");
      btnPutBack.addEventListener("click", () => {
        const ed = body.querySelector('[data-composer-input] .ProseMirror, [data-composer-input] [contenteditable="true"]');
        if (!insertPlainTextSafely(ed, doc.text, true)) return;
        const arr = getDocs(bucketKey);
        const idx = arr.indexOf(doc);
        if (idx >= 0) arr.splice(idx, 1);
        closeModal();
        renderPasteTray(body);
      });

      const btnCopy = document.createElement("button");
      btnCopy.type = "button";
      btnCopy.className = "cd-txt-modal-btn";
      btnCopy.textContent = tr("copy");
      btnCopy.addEventListener("click", () => {
        navigator.clipboard.writeText(doc.text).catch(() => {});
        btnCopy.textContent = tr("copied");
        window.setTimeout(() => {
          if (btnCopy.isConnected) btnCopy.textContent = tr("copy");
        }, 1200);
      });

      const btnDl = document.createElement("button");
      btnDl.type = "button";
      btnDl.className = "cd-txt-modal-btn";
      btnDl.textContent = tr("download");
      btnDl.addEventListener("click", () => {
        const blob = new Blob([doc.text], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = doc.fileName;
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      });

      const btnClose = document.createElement("button");
      btnClose.type = "button";
      btnClose.className = "cd-txt-modal-btn cd-txt-modal-btn-primary";
      btnClose.textContent = tr("close");
      btnClose.addEventListener("click", closeModal);

      ft.append(btnPutBack, btnCopy, btnDl, btnClose);
      modal.append(hd, pre, ft);
      backdrop.appendChild(modal);
      backdrop.addEventListener("click", (ev) => {
        if (ev.target === backdrop) closeModal();
      });
      document.body.appendChild(backdrop);
      activeModal = backdrop;
    };

    const syncPasteSendBtn = (body, hasDocs) => {
      if (!body || !body.isConnected) return;
      const existing = body.querySelector(".cd-paste-queue-send-btn");
      if (!hasDocs) {
        if (existing) existing.remove();
        return;
      }
      const actions =
        body.querySelector('[data-cd-comp-actions="1"]') ||
        body.querySelector('[data-composer-trailing-controls] [class*="FooterActions-"]') ||
        body.querySelector("[data-composer-trailing-controls]");
      if (!actions) return;
      let btn = existing;
      if (btn && btn.parentElement !== actions) {
        btn.remove();
        btn = null;
      }
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cd-paste-queue-send-btn";
        btn.setAttribute("data-cdx-ui", "1");
        btn.innerHTML =
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';
        btn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          if (flushing) return;
          const docs = docsByKey.get(getBucketKey());
          if (!docs || !docs.length) {
            renderPasteTray(body);
            return;
          }
          flushing = true;
          const inserted = flushPasteDocsIntoEditor(body);
          requestAnimationFrame(() => {
            flushing = false;
            if (inserted) clickSendWhenReady(body, 0);
          });
        });
        actions.appendChild(btn);
      }
      const lbl = tr("sendQueued");
      if (btn.getAttribute("aria-label") !== lbl) {
        btn.setAttribute("aria-label", lbl);
        btn.setAttribute("title", lbl);
      }
    };

    const renderPasteTray = (body) => {
      if (!body || !body.isConnected) return;
      const bucketKey = getBucketKey();
      const docs = docsByKey.get(bucketKey) || [];
      const isPill = body.getAttribute("data-cd-comp-mode") === "pill";
      const rows = body.querySelector(":scope > [data-composer-rows]");
      const host = isPill && rows ? rows : body;
      const other = host === body ? rows : body;
      if (other) {
        const stale = other.querySelector(":scope > .cd-paste-tray");
        if (stale) stale.remove();
      }
      let tray = host.querySelector(":scope > .cd-paste-tray");
      if (!docs.length) {
        if (tray) tray.remove();
        if (body.hasAttribute("data-cd-paste-ready")) body.removeAttribute("data-cd-paste-ready");
        syncPasteSendBtn(body, false);
        return;
      }
      if (body.getAttribute("data-cd-paste-ready") !== "1") body.setAttribute("data-cd-paste-ready", "1");
      syncPasteSendBtn(body, true);
      if (!tray) {
        tray = document.createElement("div");
        tray.className = "cd-paste-tray";
        tray.setAttribute("data-cdx-ui", "1");
        host.insertBefore(tray, host.firstChild);
      }
      const sig = docs.map((d) => d.id).join(",") + "|" + _bus.getLocale();
      if (tray.getAttribute("data-cd-sig") === sig) return;
      tray.setAttribute("data-cd-sig", sig);
      tray.innerHTML = "";
      for (let i = 0; i < docs.length; i++) {
        const doc = docs[i];
        const tile = document.createElement("div");
        tile.className = "cd-paste-doc-tile";
        tile.setAttribute("role", "button");
        tile.setAttribute("tabindex", "0");
        const top = document.createElement("div");
        top.className = "cd-paste-tile-top";
        const badge = document.createElement("span");
        badge.className = "cd-paste-tile-badge";
        badge.textContent = "TXT";
        const ln = document.createElement("span");
        ln.className = "cd-paste-tile-lines";
        ln.textContent = `${tr("lines", { n: doc.lines })} · ${doc.size}`;
        top.append(badge, ln);

        const bd = document.createElement("div");
        bd.className = "cd-paste-tile-body";
        const nm = document.createElement("div");
        nm.className = "cd-paste-tile-name";
        nm.textContent = doc.fileName;
        const sp = document.createElement("span");
        sp.textContent = doc.preview;
        bd.append(nm, sp);

        const rm = document.createElement("button");
        rm.type = "button";
        rm.className = "cd-paste-tile-rm";
        rm.textContent = "×";
        rm.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const arr = getDocs(bucketKey);
          const idx = arr.indexOf(doc);
          if (idx >= 0) arr.splice(idx, 1);
          renderPasteTray(body);
        });

        tile.addEventListener("click", () => openDocModal(bucketKey, doc, body));
        tile.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            openDocModal(bucketKey, doc, body);
          }
        });
        tile.append(top, bd, rm);
        tray.appendChild(tile);
      }
    };

    const clearPillMarks = (body) => {
      body.removeAttribute("data-cd-comp-mode");
      body.removeAttribute("data-cd-comp-perm");
      body.removeAttribute("data-cd-has-att");
      const root = body.closest && body.closest("[data-composer-layout]");
      if (root) root.removeAttribute("data-cd-comp-root");
      body
        .querySelectorAll(
          "[data-cd-comp-input-slot],[data-cd-comp-controls-slot],[data-cd-comp-leading],[data-cd-comp-leading-parent],[data-cd-comp-trailing-wrap],[data-cd-comp-trailing-inner],[data-cd-comp-actions],[data-cd-comp-meta-right]"
        )
        .forEach((el) => {
          el.removeAttribute("data-cd-comp-input-slot");
          el.removeAttribute("data-cd-comp-controls-slot");
          el.removeAttribute("data-cd-comp-leading");
          el.removeAttribute("data-cd-comp-leading-parent");
          el.removeAttribute("data-cd-comp-trailing-wrap");
          el.removeAttribute("data-cd-comp-trailing-inner");
          el.removeAttribute("data-cd-comp-actions");
          el.removeAttribute("data-cd-comp-meta-right");
        });
    };

    const setAttrIf = (el, k, v) => {
      if (el && el.getAttribute(k) !== v) el.setAttribute(k, v);
    };

    const syncNavPreviewPopovers = () => {
      const previews = document.querySelectorAll("[data-thread-user-message-navigation-tooltip-preview]");
      for (let i = 0; i < previews.length; i++) {
        const pop = previews[i].closest('[data-slot="popover-content"], [data-radix-popper-content-wrapper] > div');
        if (pop) setAttrIf(pop, "data-cd-nav-preview-pop", "1");
      }
      const reqCards = document.querySelectorAll("[data-composer-request-card]");
      for (let i = 0; i < reqCards.length; i++) {
        const card = reqCards[i];
        const isQ = Boolean(
          card.closest(".composer-question-open") ||
            card.querySelector('[data-request-input-dismiss], [role="radiogroup"], [role="radio"]')
        );
        if (isQ) setAttrIf(card, "data-cd-ask-card", "1");
        else if (card.hasAttribute("data-cd-ask-card")) card.removeAttribute("data-cd-ask-card");
      }
      const menus = document.querySelectorAll("[data-radix-menu-content]");
      for (let i = 0; i < menus.length; i++) {
        const m = menus[i];
        if (m.querySelector("input")) setAttrIf(m, "data-cd-search-menu", "1");
        else if (m.hasAttribute("data-cd-search-menu")) m.removeAttribute("data-cd-search-menu");
      }
    };

    const syncPillPopovers = () => {
      syncNavPreviewPopovers();
      const openMenus = document.querySelectorAll(
        '[data-radix-menu-content][data-state="open"][data-side="top"], [data-radix-popover-content][data-state="open"][data-side="top"]'
      );
      if (!openMenus.length) return;
      const pillBody = [...document.querySelectorAll('[data-composer-body][data-cd-comp-mode="pill"]')].find((b) => b.offsetWidth > 0);
      const pillRect = pillBody ? pillBody.getBoundingClientRect() : null;
      for (let i = 0; i < openMenus.length; i++) {
        const m = openMenus[i];
        const lblId = m.getAttribute("aria-labelledby");
        const trig = lblId ? document.getElementById(lblId) : null;
        const fromTrigger = Boolean(
          trig &&
            trig.closest &&
            trig.closest(
              '[data-composer-body][data-cd-comp-mode="pill"] [data-cd-comp-leading="1"], [data-composer-body][data-cd-comp-mode="pill"] [data-cd-comp-meta-right="1"]'
            )
        );
        const isModelPickerInPill = Boolean(
          pillRect &&
            m.classList.contains("ModelPickerDropdownContent-BBm8p1") &&
            m.getBoundingClientRect().left >= pillRect.left - 80
        );
        if (fromTrigger || isModelPickerInPill) {
          if (m.getAttribute("data-cd-lift-pill") !== "1") m.setAttribute("data-cd-lift-pill", "1");
        } else if (m.hasAttribute("data-cd-lift-pill")) {
          m.removeAttribute("data-cd-lift-pill");
        }
      }
    };

    const patchedComposerEditors = new WeakMap();
    const activeComposerPatches = new Set();

    const findComposerFiberHandles = (ed) => {
      if (!ed || !ed.parentElement) return null;
      let cur = ed.parentElement;
      for (let hop = 0; hop < 4 && cur; hop++, cur = cur.parentElement) {
        const fk = Object.keys(cur).find((k) => k.startsWith("__reactFiber"));
        if (!fk) continue;
        let f = cur[fk];
        let cc = null;
        let view = null;
        let hookBox = null;
        for (let i = 0; i < 160 && f; i++, f = f.return) {
          const p = f.memoizedProps;
          if (!view && p && p.composerController && p.composerController.view && p.composerController.view.dom === ed) {
            cc = p.composerController;
            view = cc.view;
          }
          if (!hookBox && p && typeof p.onDocumentChange === "function") {
            let s = f.memoizedState;
            for (let j = 0; j < 45 && s; j++, s = s.next) {
              const mv = s.memoizedState;
              if (mv && typeof mv === "object" && "impl" in mv && typeof mv.impl === "function" && mv.impl.length === 2) {
                hookBox = mv;
                break;
              }
            }
          }
          if (view && hookBox) break;
        }
        if (view || hookBox) return { cc, view, hookBox };
      }
      return null;
    };

    const unpatchComposerEntry = (entry) => {
      if (!entry || entry.cleaned) return;
      entry.cleaned = true;
      entry.flush();
      if (entry.scrollRaf) {
        cancelAnimationFrame(entry.scrollRaf);
        entry.scrollRaf = 0;
      }
      if (entry.cc && entry.origRequestSubmitWhenReady) {
        try {
          if (entry.hadOwnReqSubmit) entry.cc.requestSubmitWhenReady = entry.origRequestSubmitWhenReady;
          else delete entry.cc.requestSubmitWhenReady;
        } catch {}
      }
      if (entry.emitter && entry.origEmitterEmit) {
        try {
          if (entry.hadOwnEmitterEmit) entry.emitter.emit = entry.origEmitterEmit;
          else delete entry.emitter.emit;
        } catch {}
      }
      if (entry.txTarget) {
        try {
          if (entry.hadOwnTxDispatch) entry.txTarget.dispatchEvent = entry.origTxDispatch;
          else delete entry.txTarget.dispatchEvent;
        } catch {}
      }
      if (entry.view && entry.origScrollToSel) {
        try {
          entry.view.scrollToSelection = entry.origScrollToSel;
        } catch {}
      }
      if (entry.hookBox && entry.latestImpl) {
        try {
          Object.defineProperty(entry.hookBox, "impl", {
            configurable: true,
            enumerable: true,
            writable: true,
            value: entry.latestImpl
          });
        } catch {}
      }
      if (entry.ed && entry.onFocusOut) {
        entry.ed.removeEventListener("focusout", entry.onFocusOut);
      }
      if (entry.ed && entry.onFocusIn) {
        entry.ed.removeEventListener("focusin", entry.onFocusIn);
      }
      if (entry.ed && entry.onCompositionEnd) {
        entry.ed.removeEventListener("compositionend", entry.onCompositionEnd);
      }
      if (entry.ed && entry.onBeforeInput) {
        entry.ed.removeEventListener("beforeinput", entry.onBeforeInput);
      }
      activeComposerPatches.delete(entry);
    };

    const isPlainTxContinuation = (ev, view, ed, sugPlugin, dictPlugin) => {
      try {
        if (!ev || !ev.transaction || !ev.previousState || !view || view.isDestroyed || !view.state) return false;
        const tr = ev.transaction;
        const prev = ev.previousState;
        const next = view.state;
        if (!tr.docChanged) {
          if (!tr.selectionSet || !tr.selection || !tr.selection.empty || tr.getMeta("pointer")) return false;
          if (sugPlugin) {
            const ps = sugPlugin.getState(prev);
            const ns = sugPlugin.getState(next);
            if ((ps && ps.active) || (ns && ns.active)) return false;
          }
          if (dictPlugin && (dictPlugin.getState(prev) || dictPlugin.getState(next))) return false;
          const prevEmpty = prev.doc.content.size <= 2 && !(prev.doc.textContent || "").trim();
          return !prevEmpty;
        }
        if (
          tr.getMeta("paste") ||
          tr.getMeta("uiEvent") === "paste" ||
          tr.getMeta("uiEvent") === "drop" ||
          tr.getMeta("history$") ||
          tr.getMeta("addToHistory") === false
        ) {
          return false;
        }
        const prevEmpty = prev.doc.content.size <= 2 && !(prev.doc.textContent || "").trim();
        const nextEmpty = next.doc.content.size <= 2 && !(next.doc.textContent || "").trim();
        if (prevEmpty || nextEmpty) return false;
        if (sugPlugin) {
          const ps = sugPlugin.getState(prev);
          const ns = sugPlugin.getState(next);
          if ((ps && ps.active) || (ns && ns.active)) return false;
        } else if (ed && ed.getAttribute("aria-controls")) {
          return false;
        }
        if (dictPlugin && (dictPlugin.getState(prev) || dictPlugin.getState(next))) return false;
        if (prev.doc.childCount !== next.doc.childCount) return false;
        if (!tr.steps || tr.steps.length !== 1) return false;
        const step = tr.steps[0];
        if (!step || typeof step.from !== "number" || typeof step.to !== "number" || !step.slice) return false;
        const sl = step.slice;
        if (sl.openStart !== 0 || sl.openEnd !== 0 || sl.content.childCount > 1) return false;
        if (sl.content.childCount === 1) {
          const fc = sl.content.firstChild;
          if (!fc || !fc.isText) return false;
          const txt = fc.text || "";
          if (txt.length > 64 || /[/@$>`:\r\n#]/.test(txt)) return false;
        }
        if (step.to > step.from) {
          if (step.to - step.from > 64) return false;
          let hasSpecial = false;
          prev.doc.nodesBetween(step.from, step.to, (node) => {
            if ((node.isAtom && !node.isText) || (node.marks && node.marks.length > 0)) {
              hasSpecial = true;
              return false;
            }
          });
          if (hasSpecial) return false;
        }
        const safePos = Math.min(Math.max(0, step.from), next.doc.content.size);
        const $pos = next.doc.resolve(safePos);
        if ($pos && $pos.parent && $pos.parent.type && $pos.parent.type.name === "code_block") return false;
        return true;
      } catch {
        return false;
      }
    };

    const patchCodexComposer = (ed) => {
      if (!ed || !ed.isConnected || patchedComposerEditors.has(ed)) return;
      const handles = findComposerFiberHandles(ed);
      if (!handles) return;
      const { cc, view, hookBox } = handles;
      const entry = {
        ed,
        cc: cc || null,
        view,
        hookBox,
        origScrollToSel: null,
        latestImpl: null,
        txTarget: null,
        origTxDispatch: null,
        hadOwnTxDispatch: false,
        origRequestSubmitWhenReady: null,
        hadOwnReqSubmit: false,
        emitter: null,
        origEmitterEmit: null,
        hadOwnEmitterEmit: false,
        scrollRaf: 0,
        timer: 0,
        pending: null,
        txTimer: 0,
        pendingTxEv: null,
        scrolledOnce: false,
        lastDocChildren: view && view.state && view.state.doc ? view.state.doc.childCount : 0,
        cleaned: false,
        flushDoc: () => {},
        flushTx: () => {},
        flush: () => {},
        onFocusIn: null,
        onFocusOut: null,
        onCompositionEnd: null,
        onBeforeInput: null
      };

      const hasComposerOverflow = (dom) => {
        let cur = dom;
        for (let i = 0; i < 5 && cur && cur.nodeType === 1; i++, cur = cur.parentElement) {
          if (cur.scrollHeight > cur.clientHeight + 2 || cur.scrollWidth > cur.clientWidth + 2) return true;
          if (cur.hasAttribute("data-composer-body") || cur.hasAttribute("data-composer-layout")) break;
        }
        return false;
      };

      if (view && typeof view.scrollToSelection === "function") {
        const origScroll = view.scrollToSelection;
        entry.origScrollToSel = origScroll;
        view.scrollToSelection = function () {
          const self = this;
          const docChildren = self && self.state && self.state.doc ? self.state.doc.childCount : 0;
          if (entry.scrolledOnce && docChildren === entry.lastDocChildren && self && self.dom && !hasComposerOverflow(self.dom)) {
            if (window.__cdxPerfStats) window.__cdxPerfStats.scrollSelSkipped++;
            return;
          }
          entry.lastDocChildren = docChildren;
          if (entry.scrollRaf) return;
          entry.scrollRaf = requestAnimationFrame(() => {
            entry.scrollRaf = 0;
            if (self && !self.isDestroyed && self.dom && self.dom.isConnected) {
              entry.scrolledOnce = true;
              try {
                origScroll.call(self);
              } catch {}
            }
          });
        };
        entry.onFocusIn = () => {
          entry.scrolledOnce = false;
        };
        ed.addEventListener("focusin", entry.onFocusIn, { passive: true });
      }

      if (view && view.state && Array.isArray(view.state.plugins)) {
        const plugins = view.state.plugins;
        const txPlugin = plugins.find((p) => p && p.key === "transactionEventPlugin$");
        const txState = txPlugin && txPlugin.getState(view.state);
        const txTarget = txState && txState.eventTarget;
        if (txTarget && typeof txTarget.dispatchEvent === "function") {
          const sugPlugin = plugins.find((p) => p && p.key === "composer-suggestion-ui$") || null;
          const dictPlugin = plugins.find((p) => p && p.key === "composerDictation$") || null;
          entry.txTarget = txTarget;
          entry.hadOwnTxDispatch = Object.prototype.hasOwnProperty.call(txTarget, "dispatchEvent");
          entry.origTxDispatch = txTarget.dispatchEvent;
          const flushTx = () => {
            if (!entry.txTimer) return;
            window.clearTimeout(entry.txTimer);
            entry.txTimer = 0;
            const pendingEv = entry.pendingTxEv;
            entry.pendingTxEv = null;
            if (!pendingEv || view.isDestroyed) return;
            if (entry.cc && entry.cc.pendingSubmit) return;
            if (pendingEv.transaction && view.state && pendingEv.transaction.doc && pendingEv.transaction.doc !== view.state.doc) return;
            try {
              entry.origTxDispatch.call(txTarget, pendingEv);
            } catch {}
          };
          entry.flushTx = flushTx;
          txTarget.dispatchEvent = function (ev) {
            const hasPendingSubmit = Boolean(entry.cc && entry.cc.pendingSubmit);
            if (!hasPendingSubmit && isPlainTxContinuation(ev, view, ed, sugPlugin, dictPlugin)) {
              if (entry.txTimer) window.clearTimeout(entry.txTimer);
              const keepDocChanged = Boolean(
                entry.pendingTxEv &&
                  entry.pendingTxEv.transaction &&
                  entry.pendingTxEv.transaction.docChanged &&
                  !(ev && ev.transaction && ev.transaction.docChanged)
              );
              if (!keepDocChanged) entry.pendingTxEv = ev;
              entry.txTimer = window.setTimeout(flushTx, 180);
              if (window.__cdxPerfStats) window.__cdxPerfStats.txEventsCoalesced++;
              return true;
            }
            if (entry.txTimer) {
              if (ev && ev.transaction && ev.transaction.docChanged) {
                window.clearTimeout(entry.txTimer);
                entry.txTimer = 0;
                entry.pendingTxEv = null;
              } else {
                flushTx();
              }
            }
            return entry.origTxDispatch.call(this, ev);
          };
        }
      }

      if (hookBox && typeof hookBox.impl === "function") {
        entry.latestImpl = hookBox.impl;
        let prevEmpty = !(ed.textContent || "").trim();
        const flushDoc = () => {
          if (!entry.timer) return;
          window.clearTimeout(entry.timer);
          entry.timer = 0;
          const args = entry.pending;
          entry.pending = null;
          if (!args || typeof entry.latestImpl !== "function") return;
          if (view && !view.isDestroyed && view.state && view.state.doc && args[0] && view.state.doc !== args[0]) return;
          try {
            entry.latestImpl(args[0], args[1]);
          } catch {}
        };
        entry.flushDoc = flushDoc;
        const wrapped = (doc, plain) => {
          const isEmpty = !doc || (doc.content && doc.content.size <= 2 && !(doc.textContent || "").trim());
          if (isEmpty || isEmpty !== prevEmpty) {
            prevEmpty = isEmpty;
            if (entry.timer) {
              window.clearTimeout(entry.timer);
              entry.timer = 0;
              entry.pending = null;
            }
            return entry.latestImpl(doc, plain);
          }
          if (entry.timer) window.clearTimeout(entry.timer);
          entry.pending = [doc, plain];
          entry.timer = window.setTimeout(flushDoc, 220);
        };
        try {
          Object.defineProperty(hookBox, "impl", {
            configurable: true,
            enumerable: true,
            get() {
              return wrapped;
            },
            set(fn) {
              if (typeof fn === "function" && fn !== wrapped) entry.latestImpl = fn;
            }
          });
        } catch {
          entry.hookBox = null;
        }
      }

      entry.flush = () => {
        entry.flushDoc();
        entry.flushTx();
      };
      if (cc && typeof cc.requestSubmitWhenReady === "function") {
        entry.hadOwnReqSubmit = Object.prototype.hasOwnProperty.call(cc, "requestSubmitWhenReady");
        entry.origRequestSubmitWhenReady = cc.requestSubmitWhenReady;
        cc.requestSubmitWhenReady = function () {
          entry.flush();
          return entry.origRequestSubmitWhenReady.apply(this, arguments);
        };
      }
      if (cc && cc.eventEmitter && typeof cc.eventEmitter.emit === "function") {
        entry.emitter = cc.eventEmitter;
        entry.hadOwnEmitterEmit = Object.prototype.hasOwnProperty.call(cc.eventEmitter, "emit");
        entry.origEmitterEmit = cc.eventEmitter.emit;
        cc.eventEmitter.emit = function (evName) {
          if (evName === "submit") entry.flush();
          return entry.origEmitterEmit.apply(this, arguments);
        };
      }
      if (entry.hookBox || entry.txTarget) {
        entry.onFocusOut = () => entry.flush();
        entry.onCompositionEnd = () => entry.flush();
        entry.onBeforeInput = (ev) => {
          if (ev && (ev.inputType === "insertParagraph" || ev.inputType === "insertLineBreak")) {
            entry.flush();
          }
        };
        ed.addEventListener("focusout", entry.onFocusOut, { passive: true });
        ed.addEventListener("compositionend", entry.onCompositionEnd, { passive: true });
        ed.addEventListener("beforeinput", entry.onBeforeInput, { passive: true });
      }

      patchedComposerEditors.set(ed, entry);
      activeComposerPatches.add(entry);
    };

    const flushAllPatchedComposers = () => {
      for (const entry of [...activeComposerPatches]) {
        entry.flush();
        if (!entry.ed || !entry.ed.isConnected) {
          unpatchComposerEntry(entry);
        }
      }
    };
    _bus.flushComposerDrafts = flushAllPatchedComposers;

    const tagComposers = () => {
      const bodies = document.querySelectorAll("[data-composer-body]");
      for (let i = 0; i < bodies.length; i++) {
        const body = bodies[i];
        const w = body.offsetWidth;
        if (w <= 0) continue;
        const pmEd = body.querySelector('[data-composer-input] .ProseMirror[contenteditable="true"], .ProseMirror[contenteditable="true"]');
        if (pmEd) patchCodexComposer(pmEd);
        const inFooter = Boolean(body.closest("[data-thread-scroll-footer]"));
        const rows = body.querySelector(":scope > [data-composer-rows]");
        const expanded = body.hasAttribute("data-composer-expanded");
        const hasNativeBlockers = Boolean(
          body.querySelector("[data-composer-request-card], [data-composer-mode-tag]") ||
            (rows && (rows.hasAttribute("data-dictation-view") || rows.hasAttribute("data-dictation-restoring")))
        );
        if (!inFooter || !rows || expanded || hasNativeBlockers || w < 620) {
          if (body.hasAttribute("data-cd-comp-mode")) clearPillMarks(body);
          renderPasteTray(body);
          continue;
        }
        const inputEl = rows.querySelector("[data-composer-input]");
        const addBtn = rows.querySelector('[data-composer-navigation-target="add-context"]');
        const leading = rows.querySelector("[data-composer-leading-controls]");
        const trailing = rows.querySelector("[data-composer-trailing-controls]");
        if (!inputEl || !addBtn || !leading || !trailing) {
          if (body.hasAttribute("data-cd-comp-mode")) clearPillMarks(body);
          renderPasteTray(body);
          continue;
        }
        let inputSlot = inputEl;
        while (inputSlot && inputSlot.parentElement !== rows) inputSlot = inputSlot.parentElement;
        let controlsSlot = leading;
        while (controlsSlot && controlsSlot.parentElement !== rows) controlsSlot = controlsSlot.parentElement;

        const actionsWrap =
          trailing.querySelector('[class*="FooterActions-"]') ||
          (() => {
            const sendOrMic = trailing.querySelector(
              'button[aria-label="Send"], button[aria-label="发送"], button[aria-label="Stop"], button[aria-label="停止"], button[aria-label*="voice" i], button[aria-label*="语音" i], button.bg-composer-primary, button[data-dictation-button]'
            );
            if (!sendOrMic) return null;
            let cur = sendOrMic.parentElement;
            while (cur && cur.parentElement && cur.parentElement.parentElement !== trailing) cur = cur.parentElement;
            return cur && cur !== trailing ? cur : null;
          })();

        if (!inputSlot || !controlsSlot || !actionsWrap || !actionsWrap.parentElement) {
          if (body.hasAttribute("data-cd-comp-mode")) clearPillMarks(body);
          renderPasteTray(body);
          continue;
        }

        const trailingInner = actionsWrap.parentElement;
        let metaRight = null;
        for (let k = 0; k < trailingInner.children.length; k++) {
          const ch = trailingInner.children[k];
          if (ch !== actionsWrap) {
            metaRight = ch;
            break;
          }
        }

        setAttrIf(body, "data-cd-comp-mode", "pill");
        const hasPerm = Boolean(body.querySelector('[data-composer-navigation-target="permissions"]'));
        setAttrIf(body, "data-cd-comp-perm", hasPerm ? "1" : "0");
        const hasVisibleAtt = Boolean(body.querySelector("[data-visible-attachments]"));
        if (hasVisibleAtt) {
          setAttrIf(body, "data-cd-has-att", "1");
        } else if (body.hasAttribute("data-cd-has-att")) {
          body.removeAttribute("data-cd-has-att");
        }
        const compRoot = body.closest && body.closest("[data-composer-layout]");
        if (compRoot) setAttrIf(compRoot, "data-cd-comp-root", "pill");
        setAttrIf(inputSlot, "data-cd-comp-input-slot", "1");
        if (controlsSlot && controlsSlot !== leading) {
          setAttrIf(controlsSlot, "data-cd-comp-controls-slot", "1");
        } else if (leading.hasAttribute("data-cd-comp-controls-slot")) {
          leading.removeAttribute("data-cd-comp-controls-slot");
        }
        setAttrIf(leading, "data-cd-comp-leading", "1");
        let p = addBtn.parentElement;
        while (p && p !== leading) {
          setAttrIf(p, "data-cd-comp-leading-parent", "1");
          p = p.parentElement;
        }
        setAttrIf(trailing, "data-cd-comp-trailing-wrap", "1");
        if (trailingInner !== trailing) setAttrIf(trailingInner, "data-cd-comp-trailing-inner", "1");
        setAttrIf(actionsWrap, "data-cd-comp-actions", "1");
        if (metaRight) setAttrIf(metaRight, "data-cd-comp-meta-right", "1");
        syncSendingState(body);
        renderPasteTray(body);
      }
      syncPillPopovers();
    };

    const isStopActionBtn = (btn) => {
      if (!btn) return false;
      const lbl = btn.getAttribute("aria-label") || "";
      if (/^(stop|停止|cancel|取消)/i.test(lbl)) return true;
      return btn.classList && btn.classList.contains("bg-neutral-solid");
    };

    const SEND_BTN_SEL =
      'button.size-token-button-composer:not(:disabled), button[aria-label="Send"]:not(:disabled), button[aria-label="发送"]:not(:disabled), button.bg-composer-primary:not(:disabled)';

    const isVoiceActionBtn = (btn) => {
      if (!btn) return false;
      const lbl = btn.getAttribute("aria-label") || "";
      if (VOICE_BTN_RE.test(lbl)) return true;
      if (btn.hasAttribute("data-dictation-button")) return true;
      return Boolean(btn.querySelector('[class*="voice" i], [data-voice-mode]'));
    };

    const flushPasteDocsIntoEditor = (body) => {
      const bucketKey = getBucketKey();
      const docs = docsByKey.get(bucketKey);
      if (!docs || !docs.length) return false;
      const ed = body && body.querySelector('[data-composer-input] .ProseMirror, [data-composer-input] [contenteditable="true"]');
      if (!ed) return false;
      const combined = docs.map((d) => d.text).join("\n\n");
      const cur = (ed.textContent || "").trim();
      const payload = cur ? "\n\n" + combined : combined;
      if (!insertPlainTextSafely(ed, payload, true)) return false;
      docs.length = 0;
      renderPasteTray(body);
      return true;
    };

    const clickSendWhenReady = (body, tries) => {
      const ed = body.querySelector('[data-composer-input] .ProseMirror, [data-composer-input] [contenteditable="true"]');
      const hasContent = Boolean((ed && (ed.textContent || "").trim()) || body.querySelector("[data-visible-attachments]"));
      const sendBtn = body.querySelector(SEND_BTN_SEL);
      if (hasContent && sendBtn && !isVoiceActionBtn(sendBtn) && !isStopActionBtn(sendBtn)) {
        markSending(body);
        if (typeof _bus.notifySend === "function") _bus.notifySend(body);
        sendBtn.click();
        return;
      }
      if (tries < 30) {
        requestAnimationFrame(() => clickSendWhenReady(body, tries + 1));
      }
    };

    const onPasteCapture = (ev) => {
      if (skipInternalPaste) return;
      const t = ev.target;
      if (!t || !t.closest) return;
      const ed = t.closest('[data-composer-input] .ProseMirror, [data-composer-input] [contenteditable="true"]');
      if (!ed) return;
      const sel = window.getSelection();
      const anchor = sel && sel.anchorNode ? (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement) : null;
      if (anchor && anchor.closest && anchor.closest("pre, code")) return;
      const cd = ev.clipboardData;
      if (!cd) return;
      flushAllPatchedComposers();
      if (typeof _bus.invalidateCodeBlockCache === "function") _bus.invalidateCodeBlockCache();
      if (cd.files && cd.files.length > 0) {
        requestAnimationFrame(tagComposers);
        window.setTimeout(tagComposers, 60);
        window.setTimeout(tagComposers, 240);
        return;
      }
      const text = cd.getData("text/plain") || "";
      if (!text) return;
      const lines = typeof _bus.countLinesFast === "function" ? _bus.countLinesFast(text) : text.split(/\r?\n/).length;
      if (text.length < PASTE_CHAR_MIN && lines < PASTE_LINE_MIN) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const bucketKey = getBucketKey();
      const id = docSeq++;
      const preview = text.replace(/\s+/g, " ").trim().slice(0, 140);
      const fileName = _bus.deriveTxtFileName(text, id);
      const size = _bus.fmtBytes(text);
      getDocs(bucketKey).push({ id, text, lines, preview, fileName, size });
      const body = ed.closest("[data-composer-body]");
      if (body) renderPasteTray(body);
    };

    let flushing = false;
    let sendTimer = 0;
    const clearSendingMark = () => {
      if (sendTimer) {
        window.clearTimeout(sendTimer);
        sendTimer = 0;
      }
      document.querySelectorAll('[data-cd-sending="1"]').forEach((el) => el.removeAttribute("data-cd-sending"));
    };
    const markSending = (body) => {
      if (!body || !body.isConnected) return;
      clearSendingMark();
      body.setAttribute("data-cd-sending", "1");
      const inHome = Boolean(body.closest && body.closest(".HomeComposer-Qhi6gi"));
      sendTimer = window.setTimeout(() => {
        sendTimer = 0;
        if (body.isConnected) body.removeAttribute("data-cd-sending");
      }, inHome ? 5000 : 1600);
    };
    const syncSendingState = (body) => {
      if (!body || body.getAttribute("data-cd-sending") !== "1") return;
      const inHome = Boolean(body.closest && body.closest(".HomeComposer-Qhi6gi"));
      const ed = body.querySelector('[data-composer-input] .ProseMirror, [data-composer-input] [contenteditable="true"]');
      const hasText = Boolean(ed && (ed.textContent || "").trim());
      if (inHome) {
        if (!hasText && !body.querySelector("[data-visible-attachments]")) clearSendingMark();
        return;
      }
      const hasStop = Boolean(
        body.querySelector('button[aria-label="Stop"], button[aria-label="停止"], button[aria-label*="stop" i], button.bg-neutral-solid')
      );
      if (hasStop || (!hasText && !body.querySelector("[data-visible-attachments]"))) clearSendingMark();
    };
    const onKeyDownCapture = (ev) => {
      if (ev.key === "Escape" && activeModal) {
        ev.preventDefault();
        closeModal();
        return;
      }
      if (ev.key && ev.key !== "Enter" && ev.target && ev.target.closest && ev.target.closest('[data-composer-body][data-cd-sending="1"]')) {
        clearSendingMark();
      }
      const isEnterKey = ev.key === "Enter" || ev.code === "Enter" || ev.code === "NumpadEnter";
      if (isEnterKey || ev.key === "Escape" || ev.key === "Tab" || ((ev.ctrlKey || ev.metaKey) && ev.key)) {
        const t = ev.target;
        if (t && t.closest && t.closest(".ProseMirror[contenteditable='true']")) flushAllPatchedComposers();
      }
      if (flushing || ev.key !== "Enter" || ev.shiftKey || ev.altKey || ev.isComposing || ev.keyCode === 229) return;
      const ed = ev.target && ev.target.closest && ev.target.closest('[data-composer-input] .ProseMirror, [data-composer-input] [contenteditable="true"]');
      if (!ed) return;
      if (ed.getAttribute("aria-controls") && document.getElementById(ed.getAttribute("aria-controls"))) return;
      const body = ed.closest("[data-composer-body]");
      if (!body) return;
      flushAllPatchedComposers();
      if (typeof _bus.invalidateCodeBlockCache === "function") _bus.invalidateCodeBlockCache();
      const docs = docsByKey.get(getBucketKey());
      if (!docs || !docs.length) {
        const hasPayload = Boolean((ed.textContent || "").trim() || body.querySelector("[data-visible-attachments]"));
        if (!ev.ctrlKey && !ev.metaKey && hasPayload) {
          markSending(body);
          if (typeof _bus.notifySend === "function") _bus.notifySend(body);
        }
        return;
      }
      ev.preventDefault();
      ev.stopImmediatePropagation();
      flushing = true;
      const inserted = flushPasteDocsIntoEditor(body);
      requestAnimationFrame(() => {
        flushing = false;
        if (inserted) clickSendWhenReady(body, 0);
      });
    };

    const onClickCapture = (ev) => {
      if (flushing) return;
      const expBtn = ev.target && ev.target.closest && ev.target.closest("[data-composer-expansion-control] button");
      if (expBtn) {
        window.setTimeout(tagComposers, 0);
        window.setTimeout(tagComposers, 80);
        window.setTimeout(tagComposers, 260);
        return;
      }
      const anyCompBtn = ev.target && ev.target.closest && ev.target.closest("[data-composer-body] button:not(:disabled)");
      if (anyCompBtn) flushAllPatchedComposers();
      const btn = ev.target && ev.target.closest && ev.target.closest(SEND_BTN_SEL);
      if (!btn || isVoiceActionBtn(btn) || isStopActionBtn(btn)) return;
      const body = btn.closest("[data-composer-body]");
      if (!body) return;
      flushAllPatchedComposers();
      const ed = body.querySelector('[data-composer-input] .ProseMirror, [data-composer-input] [contenteditable="true"]');
      const hasPayload = Boolean((ed && (ed.textContent || "").trim()) || body.querySelector("[data-visible-attachments]"));
      const docs = docsByKey.get(getBucketKey());
      if (!docs || !docs.length) {
        if (!hasPayload) return;
        markSending(body);
        if (typeof _bus.notifySend === "function") _bus.notifySend(body);
        return;
      }
      ev.preventDefault();
      ev.stopImmediatePropagation();
      flushing = true;
      const inserted = flushPasteDocsIntoEditor(body);
      requestAnimationFrame(() => {
        flushing = false;
        if (inserted) clickSendWhenReady(body, 0);
      });
    };

    const onPillTriggerDown = (ev) => {
      const t = ev.target;
      if (!t || !t.closest) return;
      const anyCompBtn = t.closest("[data-composer-body] button:not(:disabled)");
      if (anyCompBtn) flushAllPatchedComposers();
      const sendBtn = t.closest(SEND_BTN_SEL);
      if (sendBtn && !isVoiceActionBtn(sendBtn) && !isStopActionBtn(sendBtn)) {
        const body = sendBtn.closest("[data-composer-body]");
        if (body && typeof _bus.captureSendOrigin === "function") _bus.captureSendOrigin(body);
      }
      if (t.closest('[data-composer-body][data-cd-comp-mode="pill"] [data-cd-comp-leading="1"] button, [data-composer-body][data-cd-comp-mode="pill"] [data-cd-comp-meta-right="1"] button')) {
        window.setTimeout(syncPillPopovers, 0);
        window.setTimeout(syncPillPopovers, 60);
        requestAnimationFrame(syncPillPopovers);
      }
    };

    onKeyDownCapture.__cdxInternal = true;
    const onPageHideFlush = () => flushAllPatchedComposers();
    const onComposerFocusIn = (ev) => {
      const t = ev.target;
      if (!t || !t.closest) return;
      const ed = t.closest('.ProseMirror[contenteditable="true"]');
      if (ed && !patchedComposerEditors.has(ed)) patchCodexComposer(ed);
    };
    document.addEventListener("paste", onPasteCapture, true);
    document.addEventListener("keydown", onKeyDownCapture, true);
    document.addEventListener("click", onClickCapture, true);
    document.addEventListener("pointerdown", onPillTriggerDown, true);
    document.addEventListener("focusin", onComposerFocusIn, { capture: true, passive: true });
    window.addEventListener("pagehide", onPageHideFlush, { passive: true });
    _bus.visHandlers.push(() => {
      if (document.hidden) flushAllPatchedComposers();
    });

    _bus.composerKick = tagComposers;
    _bus.popoverKick = syncNavPreviewPopovers;
    _bus.slowTicks.push(tagComposers);
    _bus.langHandlers.push(tagComposers);
    tagComposers();

    onClean(() => {
      closeModal();
      clearSendingMark();
      for (const entry of [...activeComposerPatches]) unpatchComposerEntry(entry);
      window.removeEventListener("pagehide", onPageHideFlush);
      document.removeEventListener("focusin", onComposerFocusIn, true);
      document.removeEventListener("paste", onPasteCapture, true);
      document.removeEventListener("keydown", onKeyDownCapture, true);
      document.removeEventListener("click", onClickCapture, true);
      document.removeEventListener("pointerdown", onPillTriggerDown, true);
      document.querySelectorAll(".cd-paste-tray, .cd-paste-queue-send-btn").forEach((el) => el.remove());
      document.querySelectorAll("[data-cd-lift-pill]").forEach((el) => el.removeAttribute("data-cd-lift-pill"));
      document.querySelectorAll("[data-cd-comp-root], [data-cd-nav-preview-pop], [data-cd-ask-card], [data-cd-search-menu]").forEach((el) => {
        el.removeAttribute("data-cd-comp-root");
        el.removeAttribute("data-cd-nav-preview-pop");
        el.removeAttribute("data-cd-ask-card");
        el.removeAttribute("data-cd-search-menu");
      });
      document.querySelectorAll("[data-composer-body]").forEach((b) => {
        b.removeAttribute("data-cd-paste-ready");
        clearPillMarks(b);
      });
      docsByKey.clear();
    });
  })();

/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  (function initMessagesAndMotion() {
    const FOLD_H = 300;
    const DOC_CHAR_MIN = 1200;
    const DOC_LINE_MIN = 28;
    const seenBubbleState = new WeakMap();
    const animatedBubbles = new WeakSet();
    const animatedAnswers = new WeakSet();
    const boundViewports = new Map();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timers = new Set();

    const armTimer = (fn, ms) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
      return id;
    };

    const I18N = {
      en: { more: "Show more", less: "Show less", expand: "Expand", collapse: "Collapse", copy: "Copy", copied: "Copied ✓", dl: "Download .txt", lines: "{n} lines", insert: "+ Insert" },
      "zh-CN": { more: "展开全文", less: "收起", expand: "展开全文", collapse: "收起", copy: "复制", copied: "已复制 ✓", dl: "下载 .txt", lines: "{n} 行", insert: "+ 填入对话框" },
      "zh-TW": { more: "展開全文", less: "收合", expand: "展開全文", collapse: "收合", copy: "複製", copied: "已複製 ✓", dl: "下載 .txt", lines: "{n} 行", insert: "+ 填入對話框" },
      ja: { more: "もっと見る", less: "折りたたむ", expand: "全文を表示", collapse: "折りたたむ", copy: "コピー", copied: "コピー済み ✓", dl: ".txt 保存", lines: "{n} 行", insert: "+ 入力欄へ" },
      ko: { more: "더 보기", less: "접기", expand: "전체 보기", collapse: "접기", copy: "복사", copied: "복사됨 ✓", dl: ".txt 저장", lines: "{n}줄", insert: "+ 입력창에 넣기" }
    };

    const tr = (k, n) => {
      const d = I18N[_bus.getLocale()] || I18N.en;
      const raw = d[k] || I18N.en[k] || k;
      return n !== undefined ? raw.replace("{n}", String(n)) : raw;
    };

    let lastSendAt = 0;
    let lastAnswerRevealUntil = 0;
    let lastLaunchOrigin = null;
    let lastLaunchOriginAt = 0;
    let lastLaunchCard = null;
    let navDetached = false;
    let navDetachedUntil = 0;
    let switchTimer = 0;
    let switchRaf = 0;
    let switchPane = null;
    let sendFollowRaf = 0;
    const sendFollowTimers = new Set();
    const hydratedViewports = new WeakSet();

    const findScrollController = (vp) => {
      if (!vp || !vp.isConnected) return null;
      try {
        const fk = Object.keys(vp).find((k) => k.startsWith("__reactFiber"));
        if (!fk) return null;
        let f = vp[fk];
        for (let i = 0; i < 8 && f; i++, f = f.return) {
          const v = f.memoizedProps && f.memoizedProps.value;
          if (v && typeof v.scrollToDistanceFromBottomPx === "function" && typeof v.scrollToBottom === "function") {
            return v;
          }
        }
      } catch {}
      return null;
    };

    const getActiveTimelineViewport = (scope) => {
      if (scope && scope.closest) {
        const direct = scope.closest("[data-app-action-timeline-scroll]");
        if (direct && direct.offsetHeight > 0) return direct;
        const host = scope.closest("[data-app-shell-active-page], [data-app-shell-main-pane]");
        const v = host && host.querySelector && host.querySelector("[data-app-action-timeline-scroll]");
        if (v && v.offsetHeight > 0) return v;
      }
      const page = _bus.getActivePage();
      const vp = page && page.querySelector && page.querySelector("[data-app-action-timeline-scroll]");
      if (vp && vp.offsetHeight > 0) return vp;
      const pane = _bus.getActiveMainPane();
      return (pane && pane.querySelector && pane.querySelector("[data-app-action-timeline-scroll]")) || null;
    };

    const cancelSendFollow = () => {
      if (sendFollowRaf) {
        cancelAnimationFrame(sendFollowRaf);
        sendFollowRaf = 0;
      }
      for (const id of sendFollowTimers) {
        window.clearTimeout(id);
        timers.delete(id);
      }
      sendFollowTimers.clear();
    };

    const stickViewportToBottom = (vp, forceSync) => {
      if (!vp || !vp.isConnected || navDetached) return 0;
      const prevTop = vp.scrollTop;
      const ctx = findScrollController(vp);
      if (ctx) {
        try {
          const spacer = typeof ctx.getResponseSpacer === "function" ? ctx.getResponseSpacer() : null;
          const spacerH = spacer && typeof spacer.getHeightPx === "function" ? spacer.getHeightPx() || 0 : 0;
          const dist = Math.max(0, vp.scrollHeight - vp.scrollTop - vp.clientHeight);
          const following = typeof ctx.shouldFollowContentGrowth === "function" ? ctx.shouldFollowContentGrowth() : true;
          if (forceSync || dist > 1 || spacerH > 1 || !following) {
            ctx.scrollToDistanceFromBottomPx(0, "instant");
            if (spacer && typeof spacer.scrollToBottom === "function") {
              spacer.scrollToBottom({ source: "jump" });
            } else {
              ctx.scrollToBottom({ source: "jump" });
            }
            if (vp.scrollHeight - vp.scrollTop - vp.clientHeight > 1 || (typeof ctx.shouldFollowContentGrowth === "function" && !ctx.shouldFollowContentGrowth())) {
              ctx.scrollToDistanceFromBottomPx(0, "instant");
            }
          }
          return Math.max(0, Math.round(vp.scrollTop - prevTop));
        } catch {}
      }
      const maxTop = Math.max(0, vp.scrollHeight - vp.clientHeight);
      if (maxTop > prevTop) vp.scrollTop = maxTop;
      return Math.max(0, Math.round(vp.scrollTop - prevTop));
    };

    const armSendFollowGuard = (vp) => {
      if (!vp || !vp.isConnected || navDetached) return;
      cancelSendFollow();
      const check = () => {
        if (!vp.isConnected || navDetached || document.hidden) return;
        const ctx = findScrollController(vp);
        const spacer = ctx && typeof ctx.getResponseSpacer === "function" ? ctx.getResponseSpacer() : null;
        const spacerH = spacer && typeof spacer.getHeightPx === "function" ? spacer.getHeightPx() || 0 : 0;
        const dist = Math.max(0, vp.scrollHeight - vp.scrollTop - vp.clientHeight);
        const following = ctx && typeof ctx.shouldFollowContentGrowth === "function" ? ctx.shouldFollowContentGrowth() : true;
        if (dist > 2 || spacerH > 2 || !following) {
          stickViewportToBottom(vp, true);
        }
      };
      sendFollowRaf = requestAnimationFrame(() => {
        sendFollowRaf = 0;
        check();
      });
      const delays = [60, 160, 340, 700, 1300];
      for (let i = 0; i < delays.length; i++) {
        const id = armTimer(() => {
          sendFollowTimers.delete(id);
          check();
        }, delays[i]);
        sendFollowTimers.add(id);
      }
    };

    const extractBlockAwareText = (root) => {
      if (!root) return "";
      const BLOCK_TAGS = new Set(["P", "DIV", "LI", "PRE", "BLOCKQUOTE", "H1", "H2", "H3", "H4", "H5", "H6", "TR"]);
      let out = "";
      const walk = (node) => {
        if (!node) return;
        if (node.nodeType === 3) {
          out += node.nodeValue || "";
          return;
        }
        if (node.nodeType !== 1) return;
        const tag = node.tagName;
        if (tag === "BR") {
          out += "\n";
          return;
        }
        const isBlock = BLOCK_TAGS.has(tag);
        if (isBlock && out && !out.endsWith("\n")) out += "\n";
        for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
        if (isBlock && out && !out.endsWith("\n")) out += "\n";
      };
      walk(root);
      return out.replace(/\n{3,}/g, "\n\n").trim();
    };

    const copyPlainText = (text) => {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        return navigator.clipboard.writeText(text).catch(() => copyFallback(text));
      }
      return copyFallback(text);
    };

    const copyFallback = (text) => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      } catch {}
    };

    const findVisibleComposer = () => {
      const list = document.querySelectorAll("[data-composer-body]");
      for (let i = 0; i < list.length; i++) {
        if (_bus.isVisible(list[i])) return list[i];
      }
      return list[0] || null;
    };

    const captureLaunchOrigin = (scope, reuseFresh) => {
      const card =
        (scope && scope.matches && scope.matches("[data-composer-body]") ? scope : null) ||
        (scope && scope.querySelector && scope.querySelector("[data-composer-body]")) ||
        findVisibleComposer();
      if (!card) return null;
      const now = performance.now();
      if (reuseFresh && card === lastLaunchCard && lastLaunchOrigin && now - lastLaunchOriginAt < 600) {
        return card;
      }
      const r = card.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        lastLaunchOrigin = { left: r.left, top: r.top, width: r.width, height: r.height };
        lastLaunchOriginAt = now;
        lastLaunchCard = card;
      }
      return card;
    };

    const fireComposerRecoil = (scope) => {
      const card = captureLaunchOrigin(scope, true);
      if (reduceMotion.matches || document.hidden || !card) return;
      if (card.classList.contains("cd-composer-fired")) return;
      card.classList.add("cd-composer-fired");
      armTimer(() => card.classList.remove("cd-composer-fired"), 180);
    };

    _bus.captureSendOrigin = captureLaunchOrigin;

    _bus.notifySend = (scope) => {
      const now = performance.now();
      lastSendAt = now;
      lastAnswerRevealUntil = now + 12000;
      navDetached = false;
      navDetachedUntil = 0;
      if (typeof _bus.markSendActive === "function") _bus.markSendActive();
      const isHome =
        _rootEl.getAttribute("data-cd-home-page") === "1" ||
        Boolean(scope && scope.closest && scope.closest(".HomeComposer-Qhi6gi"));
      if (!isHome) {
        const vp = getActiveTimelineViewport(scope);
        if (vp) {
          stickViewportToBottom(vp, true);
          armSendFollowGuard(vp);
        }
      }
      fireComposerRecoil(scope);
      if (typeof _bus.clearNewDivider === "function") _bus.clearNewDivider();
    };

    const cancelSwitchBounceAnims = (root) => {
      if (!root || typeof root.getAnimations !== "function") return;
      try {
        const list = root.getAnimations({ subtree: true });
        for (let i = 0; i < list.length; i++) {
          const a = list[i];
          if (!a || a.playState === "finished") continue;
          const nm = a.animationName || "";
          if (nm.startsWith("cd-")) continue;
          const dur = a.effect && a.effect.getTiming ? a.effect.getTiming().iterations : 1;
          if (dur === Infinity) continue;
          try {
            a.finish();
          } catch {}
        }
      } catch {}
    };

    const endSwitch = () => {
      if (switchTimer) {
        window.clearTimeout(switchTimer);
        switchTimer = 0;
      }
      if (switchRaf) {
        cancelAnimationFrame(switchRaf);
        switchRaf = 0;
      }
      if (switchPane && switchPane.isConnected) {
        switchPane.removeAttribute("data-cd-switching");
        switchPane.removeAttribute("data-cd-hydrating");
      }
      switchPane = null;
    };

    _bus.beginSwitch = (targetTid) => {
      endSwitch();
      cancelSendFollow();
      if (typeof _bus.flushComposerDrafts === "function") _bus.flushComposerDrafts();
      if (typeof _bus.closePasteModal === "function") _bus.closePasteModal();
      navDetached = false;
      navDetachedUntil = 0;
      const pane = _bus.getActiveMainPane();
      if (!pane || document.hidden) return;
      switchPane = pane;
      pane.setAttribute("data-cd-switching", "1");

      const settleBottom = () => {
        if (!switchPane || !switchPane.isConnected || navDetached) return;
        const page = _bus.getActivePage();
        const vp =
          (page && page.querySelector && page.querySelector("[data-app-action-timeline-scroll]")) ||
          switchPane.querySelector("[data-app-action-timeline-scroll]");
        if (vp && vp.offsetHeight > 0 && vp.scrollHeight > vp.clientHeight) {
          stickViewportToBottom(vp, false);
        }
      };

      switchRaf = requestAnimationFrame(() => {
        switchRaf = 0;
        settleBottom();
      });

      switchTimer = armTimer(() => {
        switchTimer = 0;
        const activePane = switchPane;
        const curTid = _bus.getActiveThreadId();
        if (!targetTid || !curTid || curTid === targetTid) {
          settleBottom();
        }
        if (activePane && activePane.isConnected) {
          activePane.removeAttribute("data-cd-switching");
        }
        if (switchPane === activePane) switchPane = null;
      }, 160);
    };

    const glidePrecedingTurns = (bubble, pushPx) => {
      if (!bubble || pushPx < 16) return;
      const turn = bubble.closest("[data-virtualized-turn]") || bubble.closest("[data-turn-key], [data-history-message-id]") || bubble.parentElement;
      if (!turn) return;
      let prev = turn.previousElementSibling;
      let count = 0;
      while (prev && count < 4) {
        if (!prev.hasAttribute("data-cdx-ui")) {
          const pr = prev.getBoundingClientRect();
          if (pr.height > 4 && pr.bottom > 44) {
            const target = prev;
            target.style.setProperty("--cd-stream-push", pushPx + "px");
            target.classList.add("cd-imessage-stream-shift");
            const cleanShift = () => {
              target.removeEventListener("animationend", cleanShift);
              target.classList.remove("cd-imessage-stream-shift");
              target.style.removeProperty("--cd-stream-push");
            };
            target.addEventListener("animationend", cleanShift);
            armTimer(cleanShift, 410);
            count++;
          } else if (pr.bottom <= 44) {
            break;
          }
        }
        prev = prev.previousElementSibling;
      }
    };

    const stabilizeAfterSend = (bubble) => {
      const turn = bubble.closest("[data-virtualized-turn]");
      if (turn) cancelSwitchBounceAnims(turn);
      const vp = bubble.closest("[data-app-action-timeline-scroll]");
      if (!vp || navDetached) return 0;
      const delta = stickViewportToBottom(vp, true);
      armSendFollowGuard(vp);
      return delta;
    };

    const flyInUserBubble = (bubble, attempt) => {
      if (!bubble || !bubble.isConnected || document.hidden) return;
      if (reduceMotion.matches) {
        stabilizeAfterSend(bubble);
        return;
      }
      const rawBr = bubble.getBoundingClientRect();
      const comp = [...document.querySelectorAll("[data-composer-body]")].find((c) => c.getBoundingClientRect().width > 0);
      const cr = (comp && comp.getBoundingClientRect()) || lastLaunchOrigin;
      if ((rawBr.height < 8 || !cr || cr.height < 8) && (attempt || 0) < 2) {
        requestAnimationFrame(() => flyInUserBubble(bubble, (attempt || 0) + 1));
        return;
      }
      const scrollDelta = stabilizeAfterSend(bubble);
      const br = bubble.getBoundingClientRect();
      let dx = -42;
      let dy = 156;
      if (br.height >= 8 && cr && cr.height >= 8) {
        dy = Math.round(Math.min(380, Math.max(96, cr.top - 4 - br.top)));
        const anchorX = cr.left + Math.min(br.width * 0.5 + 38, cr.width * 0.44);
        const centerX = br.left + br.width * 0.5;
        dx = Math.round(Math.max(-220, Math.min(0, (anchorX - centerX) * 0.58)));
      }
      const turn = bubble.closest("[data-virtualized-turn]");
      if (turn) turn.classList.add("cd-turn-flight-unclip");
      bubble.style.setProperty("--cd-fly-x", dx + "px");
      bubble.style.setProperty("--cd-fly-y", dy + "px");
      bubble.classList.add("cd-imessage-launch");
      const done = (ev) => {
        if (ev && ev.animationName && ev.animationName !== "cd-imessage-glide") return;
        bubble.removeEventListener("animationend", done);
        bubble.classList.remove("cd-imessage-launch");
        bubble.style.removeProperty("--cd-fly-x");
        bubble.style.removeProperty("--cd-fly-y");
        if (turn && turn.isConnected) turn.classList.remove("cd-turn-flight-unclip");
      };
      bubble.addEventListener("animationend", done);
      armTimer(() => done(), 470);

      const vp = bubble.closest("[data-app-action-timeline-scroll]");
      if (vp && vp.scrollTop > 12 && scrollDelta >= 16) {
        const pushPx = Math.round(Math.min(140, scrollDelta));
        glidePrecedingTurns(bubble, pushPx);
      }

      const page = bubble.closest("[data-app-shell-active-page], [data-app-shell-main-pane]");
      if (page) {
        page.classList.add("cd-turn-launched");
        armTimer(() => page.classList.remove("cd-turn-launched"), 620);
      }
    };

    const upgradeToDocCard = (bubble, inner, rawText, lineCount) => {
      if (bubble.querySelector(":scope > .cd-txt-doc-card")) return;
      const fileName = _bus.deriveTxtFileName(rawText, 1);
      const size = _bus.fmtBytes(rawText);
      inner.style.display = "none";

      const card = document.createElement("div");
      card.className = "cd-txt-doc-card";
      card.setAttribute("data-cdx-ui", "1");
      card.setAttribute("data-expanded", "0");

      const head = document.createElement("div");
      head.className = "cd-txt-doc-head";
      head.innerHTML =
        '<span class="cd-txt-doc-ic" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>';

      const meta = document.createElement("div");
      meta.className = "cd-txt-doc-meta";
      const nameEl = document.createElement("div");
      nameEl.className = "cd-txt-doc-name";
      nameEl.textContent = fileName;
      const subEl = document.createElement("div");
      subEl.className = "cd-txt-doc-sub";
      subEl.setAttribute("data-cd-doc-lines", String(lineCount));
      subEl.setAttribute("data-cd-doc-size", size);
      subEl.textContent = `${tr("lines", lineCount)} · ${size}`;
      meta.append(nameEl, subEl);
      head.appendChild(meta);

      const prev = document.createElement("div");
      prev.className = "cd-txt-doc-prev";
      prev.textContent = rawText;

      const acts = document.createElement("div");
      acts.className = "cd-txt-doc-acts";

      const btnExp = document.createElement("button");
      btnExp.type = "button";
      btnExp.className = "cd-txt-doc-btn";
      btnExp.setAttribute("data-cd-doc-act", "expand");
      btnExp.textContent = tr("expand");
      btnExp.addEventListener("click", () => {
        const exp = card.getAttribute("data-expanded") === "1";
        card.setAttribute("data-expanded", exp ? "0" : "1");
        btnExp.textContent = exp ? tr("expand") : tr("collapse");
        if (exp) {
          const r = bubble.getBoundingClientRect();
          if (r.top < 48) bubble.scrollIntoView({ block: "nearest", behavior: "instant" });
        }
      });

      const btnCopy = document.createElement("button");
      btnCopy.type = "button";
      btnCopy.className = "cd-txt-doc-btn";
      btnCopy.setAttribute("data-cd-doc-act", "copy");
      btnCopy.textContent = tr("copy");
      btnCopy.addEventListener("click", () => {
        copyPlainText(rawText);
        btnCopy.textContent = tr("copied");
        btnCopy.setAttribute("data-cd-copied", "1");
        armTimer(() => {
          if (btnCopy.isConnected) {
            btnCopy.textContent = tr("copy");
            btnCopy.removeAttribute("data-cd-copied");
          }
        }, 1200);
      });

      const btnDl = document.createElement("button");
      btnDl.type = "button";
      btnDl.className = "cd-txt-doc-btn";
      btnDl.setAttribute("data-cd-doc-act", "dl");
      btnDl.textContent = tr("dl");
      btnDl.addEventListener("click", () => {
        const blob = new Blob([rawText], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName;
        a.click();
        armTimer(() => URL.revokeObjectURL(url), 1000);
      });

      acts.append(btnExp, btnCopy, btnDl);
      card.append(head, prev, acts);
      bubble.appendChild(card);
    };

    const syncBubbleFold = (bubble, scopeWBucket) => {
      if (!bubble || !bubble.isConnected) return;
      const inner = bubble.firstElementChild;
      if (!inner) return;
      const fc = inner.firstChild;
      const lc = inner.lastChild;
      const cnt = inner.childNodes.length;
      const fLen = fc && fc.nodeType === 3 ? fc.nodeValue.length : fc && fc.childNodes ? fc.childNodes.length : -1;
      const lLen = lc && lc.nodeType === 3 ? lc.nodeValue.length : lc && lc.childNodes ? lc.childNodes.length : -1;
      const prev = seenBubbleState.get(bubble);
      const fastW = typeof scopeWBucket === "number" && scopeWBucket >= 0 ? scopeWBucket : -1;
      if (
        prev &&
        prev.fc === fc &&
        prev.lc === lc &&
        prev.cnt === cnt &&
        prev.fLen === fLen &&
        prev.lLen === lLen &&
        (fastW >= 0 ? prev.scopeW === fastW : true)
      ) {
        return;
      }
      if (bubble.querySelector('button:not(.cd-um-fold-btn):not(.cd-txt-doc-btn)')) {
        return;
      }
      const wBucket = fastW >= 0 ? fastW : Math.round((bubble.offsetWidth || 0) / 16);
      const rawText = extractBlockAwareText(inner) || inner.textContent || "";
      const charLen = rawText.length;
      if (prev && prev.fc === fc && prev.lc === lc && prev.cnt === cnt && prev.charLen === charLen && prev.wBucket === wBucket) {
        prev.fLen = fLen;
        prev.lLen = lLen;
        prev.scopeW = fastW;
        return;
      }
      const lines = typeof _bus.countLinesFast === "function" ? _bus.countLinesFast(rawText) : rawText.split(/\r?\n/).length;
      const state = { fc, lc, cnt, fLen, lLen, scopeW: fastW, charLen, wBucket, lines, mayOverflow: charLen >= 150 || lines >= 7 };
      seenBubbleState.set(bubble, state);
      if (!state.mayOverflow) {
        const oldBtn = bubble.querySelector(":scope > .cd-um-fold-btn");
        if (oldBtn) oldBtn.remove();
        bubble.removeAttribute("data-cd-um-folded");
        bubble.removeAttribute("data-cd-um-user-open");
        return;
      }

      const hasRichMedia = Boolean(
        bubble.querySelector("img, picture, video, audio, [data-file-reference], [data-inline-mention-interactive]")
      );
      if (!hasRichMedia && (charLen >= DOC_CHAR_MIN || lines >= DOC_LINE_MIN)) {
        upgradeToDocCard(bubble, inner, rawText, lines);
        return;
      }

      inner.setAttribute("data-cd-um-body", "1");
      const h = inner.scrollHeight;
      let btn = bubble.querySelector(":scope > .cd-um-fold-btn");
      if (h > FOLD_H) {
        if (!bubble.hasAttribute("data-cd-um-user-open")) {
          bubble.setAttribute("data-cd-um-folded", "1");
        }
        if (!btn) {
          btn = document.createElement("button");
          btn.type = "button";
          btn.className = "cd-um-fold-btn";
          btn.setAttribute("data-cdx-ui", "1");
          btn.addEventListener("click", () => {
            const folded = bubble.getAttribute("data-cd-um-folded") === "1";
            if (folded) {
              bubble.setAttribute("data-cd-um-folded", "0");
              bubble.setAttribute("data-cd-um-user-open", "1");
              btn.textContent = tr("less");
            } else {
              bubble.setAttribute("data-cd-um-folded", "1");
              bubble.removeAttribute("data-cd-um-user-open");
              btn.textContent = tr("more");
              const r = bubble.getBoundingClientRect();
              if (r.top < 48) bubble.scrollIntoView({ block: "nearest", behavior: "instant" });
            }
          });
          bubble.appendChild(btn);
        }
        const foldedNow = bubble.getAttribute("data-cd-um-folded") === "1";
        btn.textContent = foldedNow ? tr("more") : tr("less");
      } else {
        bubble.removeAttribute("data-cd-um-folded");
        bubble.removeAttribute("data-cd-um-user-open");
        if (btn) btn.remove();
      }
    };

    const fillComposerWithText = (text) => {
      const page = _bus.getActivePage();
      const ed = (page && page.querySelector && page.querySelector('.ProseMirror[contenteditable="true"]')) || document.querySelector('.ProseMirror[contenteditable="true"]');
      if (!ed || !text) return;
      ed.focus();
      try {
        const sel = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(ed);
        sel.removeAllRanges();
        sel.addRange(range);
        document.execCommand("insertText", false, text);
      } catch {}
    };

    const normalizePlanArray = (arr) => {
      if (!Array.isArray(arr) || !arr.length) return null;
      const out = [];
      for (let i = 0; i < arr.length; i++) {
        const x = arr[i];
        if (!x || typeof x !== "object") continue;
        const step = x.step || x.title || x.label || x.text || x.content || "";
        if (!step) continue;
        const raw = String(x.status || x.state || "pending").toLowerCase();
        const status = raw === "completed" || raw === "done" ? "completed" : raw === "in_progress" || raw === "running" || raw === "active" ? "in_progress" : "pending";
        out.push({ step: String(step), status });
      }
      return out.length ? out : null;
    };

    const extractPlanFromPortal = (portal) => {
      if (!portal || !portal.childElementCount) return null;
      const fk = Object.keys(portal).find((k) => k.startsWith("__reactFiber"));
      if (fk) {
        const q = [portal[fk]];
        let qi = 0;
        let steps = 0;
        while (qi < q.length && steps < 90) {
          const f = q[qi++];
          if (!f) continue;
          steps++;
          const mp = f.memoizedProps;
          if (mp) {
            const found =
              normalizePlanArray(mp.item && mp.item.plan) ||
              normalizePlanArray(mp.plan) ||
              normalizePlanArray(mp.steps) ||
              normalizePlanArray(mp.todoList);
            if (found) return found;
          }
          if (f.child) q.push(f.child);
          if (f.sibling && steps < 60) q.push(f.sibling);
        }
      }
      const domItems = portal.querySelectorAll("li, [data-plan-step], [role='listitem']");
      if (domItems.length) {
        const out = [];
        for (let i = 0; i < domItems.length; i++) {
          const el = domItems[i];
          const step = (el.textContent || "").trim();
          if (!step) continue;
          const stAttr = (el.getAttribute("data-status") || el.getAttribute("data-step-status") || "").toLowerCase();
          const cls = String(el.className || "");
          const hasStrike = Boolean(el.querySelector(".line-through, del, s")) || cls.includes("line-through");
          const hasSpin = Boolean(el.querySelector(".animate-spin, .LoadingIndicator-w0ICuC"));
          const status = stAttr === "completed" || stAttr === "done" || hasStrike ? "completed" : stAttr === "in_progress" || hasSpin ? "in_progress" : "pending";
          out.push({ step, status });
        }
        if (out.length) return out;
      }
      return null;
    };

    let lastPlanPortal = null;
    let lastPlanSnap = "";
    const syncStepPlanCard = (page) => {
      if (!page || !page.querySelector) return;
      const portal = page.querySelector("[data-above-composer-progress-content]");
      const existing = page.querySelector(".cd-step-plan-card[data-cdx-ui='1']");
      if (!portal || !portal.childElementCount) {
        lastPlanPortal = null;
        lastPlanSnap = "";
        if (existing) existing.remove();
        if (portal && portal.hasAttribute("data-cd-plan-replaced")) portal.removeAttribute("data-cd-plan-replaced");
        return;
      }
      const snap = portal.childElementCount + ":" + (portal.textContent || "").length;
      if (portal === lastPlanPortal && snap === lastPlanSnap && existing) return;
      lastPlanPortal = portal;
      lastPlanSnap = snap;
      const footer = page.querySelector("[data-thread-scroll-footer]");
      const plan = extractPlanFromPortal(portal);
      if (!plan || !footer) {
        if (existing) existing.remove();
        if (portal && portal.hasAttribute("data-cd-plan-replaced")) portal.removeAttribute("data-cd-plan-replaced");
        return;
      }
      const sig = plan.map((s) => (s.status || "pending") + ":" + (s.step || "")).join("|");
      const host = footer.querySelector("[data-composer-placement='thread']") || footer.querySelector("[data-composer-layout]");
      if (!host || !host.parentElement) {
        if (portal && portal.hasAttribute("data-cd-plan-replaced")) portal.removeAttribute("data-cd-plan-replaced");
        return;
      }
      if (portal && portal.getAttribute("data-cd-plan-replaced") !== "1") {
        portal.setAttribute("data-cd-plan-replaced", "1");
      }
      let card = existing;
      if (!card) {
        card = document.createElement("div");
        card.className = "cd-step-plan-card";
        card.setAttribute("data-cdx-ui", "1");
        card.style.marginBottom = "8px";
        host.parentElement.insertBefore(card, host);
      }
      if (card.getAttribute("data-cd-plan-sig") === sig) return;
      card.setAttribute("data-cd-plan-sig", sig);
      card.innerHTML = "";
      for (let i = 0; i < plan.length; i++) {
        const st = plan[i];
        const status = st.status === "completed" ? "completed" : st.status === "in_progress" ? "in_progress" : "pending";
        const row = document.createElement("div");
        row.className = "cd-step-plan-row";
        row.setAttribute("data-step-status", status);
        const ic = document.createElement("span");
        ic.className = "cd-step-ic " + (status === "completed" ? "cd-step-ic-done" : status === "in_progress" ? "cd-step-spin" : "cd-step-ic-pending");
        ic.setAttribute("aria-hidden", "true");
        const lbl = document.createElement("span");
        lbl.className = "cd-step-label";
        lbl.textContent = String(st.step || "");
        row.append(ic, lbl);
        if (status === "pending") {
          const pill = document.createElement("span");
          pill.className = "cd-step-insert-pill";
          pill.textContent = tr("insert");
          row.appendChild(pill);
          row.addEventListener("click", () => fillComposerWithText(String(st.step || "")));
        }
        card.appendChild(row);
      }
    };

    const syncExpRailBtn = (btn) => {
      if (!btn || !btn.isConnected) return;
      const next = btn.nextElementSibling;
      if (!next) return;
      if (btn.getAttribute("aria-expanded") === "true") {
        if (!next.hasAttribute("data-cd-exp-rail")) next.setAttribute("data-cd-exp-rail", "1");
      } else if (next.hasAttribute("data-cd-exp-rail")) {
        next.removeAttribute("data-cd-exp-rail");
      }
    };
    _bus.syncExpRailBtn = syncExpRailBtn;

    const syncExpandedRails = (scope) => {
      const btns = scope.querySelectorAll('[data-turn-disclosure-button][aria-expanded="true"]');
      for (let i = 0; i < btns.length; i++) syncExpRailBtn(btns[i]);
      const closed = scope.querySelectorAll('[data-turn-disclosure-button][aria-expanded="false"]');
      for (let i = 0; i < closed.length; i++) syncExpRailBtn(closed[i]);
    };

    const bindViewportTracker = (vp) => {
      if (!vp || boundViewports.has(vp)) return;
      let bottomCheckTimer = 0;
      const scheduleBottomCheck = () => {
        if (!navDetached) return;
        if (bottomCheckTimer) window.clearTimeout(bottomCheckTimer);
        bottomCheckTimer = window.setTimeout(() => {
          bottomCheckTimer = 0;
          if (!navDetached || !vp.isConnected) return;
          const distBottom = vp.scrollHeight - vp.scrollTop - vp.clientHeight;
          if (distBottom <= 24 && performance.now() > navDetachedUntil - 5800) {
            navDetached = false;
            navDetachedUntil = 0;
          }
        }, 120);
      };
      const onWheel = (ev) => {
        if (ev.deltaY < -2) {
          cancelSendFollow();
          navDetached = true;
          navDetachedUntil = performance.now() + 6500;
        } else if (ev.deltaY > 2 && navDetached) {
          scheduleBottomCheck();
        }
      };
      const onPointerScroll = (ev) => {
        const r = vp.getBoundingClientRect();
        if (ev.clientX >= r.right - 22 && ev.clientX <= r.right + 4) {
          cancelSendFollow();
          navDetached = true;
          navDetachedUntil = performance.now() + 6500;
        }
      };
      const onScroll = () => {
        if (!navDetached) return;
        scheduleBottomCheck();
      };
      vp.addEventListener("wheel", onWheel, { passive: true });
      vp.addEventListener("pointerdown", onPointerScroll, { capture: true, passive: true });
      vp.addEventListener("scroll", onScroll, { passive: true });
      boundViewports.set(vp, () => {
        if (bottomCheckTimer) window.clearTimeout(bottomCheckTimer);
        vp.removeEventListener("wheel", onWheel);
        vp.removeEventListener("pointerdown", onPointerScroll, true);
        vp.removeEventListener("scroll", onScroll);
      });
    };

    const flashNearestBubble = (vp, prevScrollTop, tries) => {
      if (!vp || !vp.isConnected) return;
      if (tries < 6 && Math.abs(vp.scrollTop - prevScrollTop) < 4) {
        armTimer(() => flashNearestBubble(vp, prevScrollTop, tries + 1), 65);
        return;
      }
      const vr = vp.getBoundingClientRect();
      const bubbles = vp.querySelectorAll('[data-user-message-bubble="true"]');
      let best = null;
      let bestDist = Infinity;
      for (let i = 0; i < bubbles.length; i++) {
        const r = bubbles[i].getBoundingClientRect();
        if (r.height <= 0) continue;
        const d = Math.abs(r.top - (vr.top + 16));
        if (d < bestDist) {
          bestDist = d;
          best = bubbles[i];
        }
      }
      if (best) {
        best.classList.remove("cd-scroll-flash");
        requestAnimationFrame(() => {
          if (!best.isConnected) return;
          best.classList.add("cd-scroll-flash");
          armTimer(() => best.classList.remove("cd-scroll-flash"), 980);
        });
      }
    };

    const onNavRailClick = (ev) => {
      const t = ev.target;
      if (!t || !t.closest) return;
      const footerBtn = t.closest("[data-thread-scroll-footer] button");
      if (
        footerBtn &&
        (footerBtn.matches('button[aria-label="Scroll to bottom"], button[aria-label*="bottom" i]') ||
          (!footerBtn.closest("[data-composer-body], [data-composer-request-card], .cd-step-plan-card, [data-cd-comp-footer]") &&
            footerBtn.querySelector("svg") &&
            !(footerBtn.textContent || "").trim()))
      ) {
        navDetached = false;
        navDetachedUntil = 0;
        return;
      }
      const item = t.closest('[data-thread-user-message-navigation-rail-list] button, [data-floating-navigation-rail-list] button');
      if (!item) return;
      cancelSendFollow();
      navDetached = true;
      navDetachedUntil = performance.now() + 6500;
      const page = _bus.getActivePage();
      const pane = _bus.getActiveMainPane();
      const vp =
        (page && page.querySelector && page.querySelector("[data-app-action-timeline-scroll]")) ||
        (pane && pane.querySelector && pane.querySelector("[data-app-action-timeline-scroll]"));
      if (vp) {
        const before = vp.scrollTop;
        armTimer(() => flashNearestBubble(vp, before, 0), 65);
      }
    };

    const onNavKey = (ev) => {
      const ae = document.activeElement;
      if (ae && (ae.isContentEditable || ae.tagName === "INPUT" || ae.tagName === "TEXTAREA")) return;
      if (ev.key === "PageUp" || ev.key === "Home" || ev.key === "ArrowUp") {
        cancelSendFollow();
        navDetached = true;
        navDetachedUntil = performance.now() + 6500;
      } else if (ev.key === "End" || ev.key === "PageDown" || ev.key === "ArrowDown") {
        const page = _bus.getActivePage();
        const vp = (page && page.querySelector && page.querySelector("[data-app-action-timeline-scroll]")) || document.querySelector("[data-app-action-timeline-scroll]");
        if (vp && vp.scrollHeight - vp.scrollTop - vp.clientHeight <= 24) {
          navDetached = false;
          navDetachedUntil = 0;
        }
      }
    };

    const syncMessages = () => {
      for (const [k, detach] of boundViewports) {
        if (!k.isConnected) {
          detach();
          boundViewports.delete(k);
        }
      }
      const page = _bus.getActivePage();
      if (!page || !page.querySelectorAll) return;
      const vp = page.querySelector("[data-app-action-timeline-scroll]");
      if (vp) bindViewportTracker(vp);
      const vpHydrated = Boolean(vp && hydratedViewports.has(vp));

      const bubbles = page.querySelectorAll('[data-user-message-bubble="true"]');
      const now = performance.now();
      const recentSend = now - lastSendAt < 5000;
      const scopeW = page.offsetWidth ? Math.round(page.offsetWidth / 16) : -1;
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        if (!animatedBubbles.has(b)) {
          animatedBubbles.add(b);
          if (i === bubbles.length - 1) {
            if (recentSend) {
              lastSendAt = 0;
              flyInUserBubble(b, 0);
            } else if (
              vpHydrated &&
              !switchPane &&
              !navDetached &&
              vp &&
              !(typeof _bus.isScrollQuiet === "function" && _bus.isScrollQuiet()) &&
              page.querySelector('[data-composer-body] button[aria-label*="stop" i], [data-composer-body] button.bg-neutral-solid, [data-response-starting], [data-shimmer-visibility-root]')
            ) {
              const dist = Math.max(0, vp.scrollHeight - vp.scrollTop - vp.clientHeight);
              if (dist <= 480) {
                stickViewportToBottom(vp, true);
                armSendFollowGuard(vp);
              }
            }
          }
        }
        syncBubbleFold(b, scopeW);
      }
      if (vp && !vpHydrated) hydratedViewports.add(vp);

      const answers = page.querySelectorAll('[data-turn-response="answer"], [data-local-conversation-final-assistant="true"]');
      const allowAnsReveal = now < lastAnswerRevealUntil;
      for (let i = 0; i < answers.length; i++) {
        const a = answers[i];
        if (!animatedAnswers.has(a)) {
          animatedAnswers.add(a);
          if (allowAnsReveal && i === answers.length - 1 && !document.hidden) {
            lastAnswerRevealUntil = 0;
            if (!navDetached && vp) {
              stickViewportToBottom(vp, true);
              armSendFollowGuard(vp);
            }
            if (!reduceMotion.matches) {
              a.classList.add("cd-assistant-reveal");
              armTimer(() => a.classList.remove("cd-assistant-reveal"), 220);
            }
          }
        }
      }

      syncExpandedRails(page);
      syncStepPlanCard(page);
    };

    onNavKey.__cdxInternal = true;
    document.addEventListener("click", onNavRailClick, true);
    document.addEventListener("keydown", onNavKey, true);

    _bus.messageKick = syncMessages;
    _bus.slowTicks.push(syncMessages);
    _bus.langHandlers.push(() => {
      document.querySelectorAll('[data-user-message-bubble="true"]').forEach((b) => {
        const btn = b.querySelector(":scope > .cd-um-fold-btn");
        if (btn) btn.textContent = b.getAttribute("data-cd-um-folded") === "1" ? tr("more") : tr("less");
      });
      document.querySelectorAll(".cd-txt-doc-card").forEach((card) => {
        const sub = card.querySelector(".cd-txt-doc-sub");
        if (sub) {
          const ln = sub.getAttribute("data-cd-doc-lines");
          const sz = sub.getAttribute("data-cd-doc-size");
          if (ln && sz) sub.textContent = `${tr("lines", ln)} · ${sz}`;
        }
        const exp = card.getAttribute("data-expanded") === "1";
        const bExp = card.querySelector('[data-cd-doc-act="expand"]');
        if (bExp) bExp.textContent = exp ? tr("collapse") : tr("expand");
        const bCopy = card.querySelector('[data-cd-doc-act="copy"]');
        if (bCopy && bCopy.getAttribute("data-cd-copied") !== "1") bCopy.textContent = tr("copy");
        const bDl = card.querySelector('[data-cd-doc-act="dl"]');
        if (bDl) bDl.textContent = tr("dl");
      });
    });

    const initPage = _bus.getActivePage();
    if (initPage && initPage.querySelectorAll) {
      initPage.querySelectorAll('[data-user-message-bubble="true"]').forEach((b) => animatedBubbles.add(b));
      initPage.querySelectorAll('[data-turn-response="answer"], [data-local-conversation-final-assistant="true"]').forEach((a) => animatedAnswers.add(a));
    }
    syncMessages();

    onClean(() => {
      endSwitch();
      cancelSendFollow();
      for (const id of timers) window.clearTimeout(id);
      timers.clear();
      for (const [, detach] of boundViewports) detach();
      boundViewports.clear();
      document.removeEventListener("click", onNavRailClick, true);
      document.removeEventListener("keydown", onNavKey, true);
      document.querySelectorAll(".cd-um-fold-btn, .cd-txt-doc-card, .cd-step-plan-card[data-cdx-ui='1']").forEach((el) => el.remove());
      document.querySelectorAll('[data-user-message-bubble="true"]').forEach((b) => {
        b.removeAttribute("data-cd-um-folded");
        b.removeAttribute("data-cd-um-user-open");
        b.classList.remove("cd-imessage-launch", "cd-scroll-flash");
        b.style.removeProperty("--cd-fly-x");
        b.style.removeProperty("--cd-fly-y");
        if (b.firstElementChild) {
          b.firstElementChild.style.display = "";
          b.firstElementChild.removeAttribute("data-cd-um-body");
        }
      });
      document.querySelectorAll(".cd-imessage-stream-shift").forEach((el) => {
        el.classList.remove("cd-imessage-stream-shift");
        el.style.removeProperty("--cd-stream-push");
      });
      document.querySelectorAll(".cd-composer-fired, .cd-turn-launched, .cd-turn-flight-unclip, .cd-assistant-reveal").forEach((el) => {
        el.classList.remove("cd-composer-fired", "cd-turn-launched", "cd-turn-flight-unclip", "cd-assistant-reveal");
      });
      document.querySelectorAll('[data-cd-exp-rail="1"]').forEach((el) => el.removeAttribute("data-cd-exp-rail"));
      document.querySelectorAll('[data-cd-plan-replaced="1"]').forEach((el) => el.removeAttribute("data-cd-plan-replaced"));
    });
  })();

/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  const _CDX_SHEETS = {"grow":{"frames":10},"default.in":{"frames":16},"default.loop":{"frames":40,"rest":38},"default.out":{"frames":14},"think.in":{"frames":16},"think.loop":{"frames":110,"seams":[54],"rest":95},"think.out":{"frames":15},"search.in":{"frames":16},"search.loop":{"frames":20,"rest":4},"search.out":{"frames":14},"read.in":{"frames":21},"read.loop":{"frames":60,"rest":44},"read.out":{"frames":19},"code.in":{"frames":16},"code.loop":{"frames":75,"seams":[18,37,56],"rest":74},"code.out":{"frames":9},"write.in":{"frames":31},"write.loop":{"frames":60,"rest":36},"write.out":{"frames":14},"compose.in":{"frames":16},"compose.loop":{"frames":62,"rest":49},"compose.out":{"frames":12},"blocked.in":{"frames":16},"blocked.loop":{"frames":30,"rest":0,"held":true},"blocked.out":{"frames":16}};
  const _CDX_SHEET_URLS = modelPassFrames(_CDX_SHEETS);

/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  (function initStatusSpritesEngine() {
    const SHEETS = typeof _CDX_SHEETS !== "undefined" ? _CDX_SHEETS : window.__CDX_SPRITE_SHEETS || {};
    const SHEET_URLS = typeof _CDX_SHEET_URLS !== "undefined" ? _CDX_SHEET_URLS : window.__CDX_SPRITE_URLS || {};
    if (!Object.keys(SHEET_URLS).length) return;

    const FRAME_MS = 33.333333333333336;
    const DEPART_MS = 380;
    const HANDOVER_MS = 500;
    const MIN_TAIL_ELAPSED_MS = 2000;
    const TAIL_REMAIN_THRESHOLD_MS = 1500;
    const TAIL_FRAMES = 20;
    const MARK_INNER =
      '<span class="cd-wm-layer" data-cd-wm-slot="a" data-cd-wm-active="1"><span class="cd-wm-box"><span class="cd-wm-strip"></span></span></span>' +
      '<span class="cd-wm-layer" data-cd-wm-slot="b"><span class="cd-wm-box"><span class="cd-wm-strip"></span></span></span>';

    const predecoded = [];
    const decodedKeys = new Set();
    let decodeScheduled = false;
    const timers = new Set();

    const armTimer = (fn, ms) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
      return id;
    };

    const cancelTimer = (id) => {
      if (id) {
        window.clearTimeout(id);
        timers.delete(id);
      }
    };

    const decodeOneSheet = (key) => {
      if (decodedKeys.has(key) || !SHEET_URLS[key] || typeof Image === "undefined") return;
      decodedKeys.add(key);
      const img = new Image();
      img.decoding = "async";
      img.src = SHEET_URLS[key];
      if (typeof img.decode === "function") img.decode().catch(() => {});
      predecoded.push(img);
    };

    const warmSheets = () => {
      if (decodeScheduled || typeof Image === "undefined") return;
      decodeScheduled = true;
      const priority = [
        "grow", "think.in", "think.loop", "think.out",
        "read.in", "read.loop", "read.out",
        "write.in", "write.loop", "write.out",
        "code.in", "code.loop", "code.out",
        "search.in", "search.loop", "search.out",
        "default.in", "default.loop", "default.out"
      ];
      for (let i = 0; i < priority.length; i++) decodeOneSheet(priority[i]);
      const rest = Object.keys(SHEET_URLS);
      armTimer(() => {
        for (let i = 0; i < rest.length; i++) decodeOneSheet(rest[i]);
      }, 16);
    };

    const DEFAULT_ONLY_RE = /^(?:working|processing|loading|connecting|reconnecting|please wait|处理中|加载中|连接中|處理中|載入中|連線中|処理中|読み込み中|接続中|처리 중|로딩 중|연결 중)[\s.…]*$/i;
    const COMPOSE_RE = /\.(?:md|mdx|txt|rst|docx?|pdf)\b|\b(?:draft(?:ing)?|compos(?:e|ing)|author(?:ing)?|changelog|readme|artifact)\b|撰写|起草|写文章|编写(?:文档|说明|手册|日志)/i;
    const CODE_RE = /\b(?:run|running|ran|execut(?:e|ing)|bash|shell|terminal|command|cmd|powershell|build(?:ing)?|compil(?:e|ing)|test(?:ing)?|lint(?:ing)?|install(?:ing)?|deploy(?:ing)?|verif(?:y|ying)|script|node|npm|python|git)\b|运行|执行|构建|编译|测试|单测|安装|部署|校验|终端/i;
    const SEARCH_RE = /\b(?:search(?:ing)?|grep(?:ping)?|glob(?:bing)?|find(?:ing)?|fetch(?:ing)?|lookup|query(?:ing)?|web\s*search|brows(?:e|ing))\b|搜索|检索|查找|抓取|查询|浏览/i;
    const READ_RE = /\b(?:read(?:ing)?|view(?:ing)?|explor(?:e|ing)|inspect(?:ing)?|examin(?:e|ing)|scan(?:ning)?|audit(?:ing)?|check(?:ing)?|compar(?:e|ing)|diff(?:ing)?)\b|读取|查看|探索|比对|拆解|核查|核对|检查|扫描|审计/i;
    const WRITE_RE = /\b(?:writ(?:e|ing)|edit(?:ing)?|updat(?:e|ing)|creat(?:e|ing)|patch(?:ing)?|refactor(?:ing)?|fix(?:ing)?|styl(?:e|ing)|implement(?:ing)?|modify(?:ing)?)\b|写入|编辑|修改|重构|修复|补齐|重写|适配|优化|调整/i;
    const THINK_RE = /\b(?:think(?:ing)?|thought|reason(?:ing)?|plan(?:ning)?|analyz(?:e|ing)|diagnos(?:e|ing)|investigat(?:e|ing)|design(?:ing)?|evaluat(?:e|ing))\b|思考|推理|规划|分析|排查|定位|设计|评估|诊断/i;

    const LEAD_COMPOSE_RE = /^(?:(?:正在|已)?(?:撰写|起草|写文章|编写)|draft(?:ing)?|compos(?:e|ing)|author(?:ing)?)/i;
    const LEAD_CODE_RE = /^(?:(?:正在|已)?(?:运行|执行|构建|编译|测试|安装|部署|校验)|run(?:ning)?|ran|execut(?:e|ing)|build(?:ing)?|test(?:ing)?|lint(?:ing)?)/i;
    const LEAD_SEARCH_RE = /^(?:(?:正在|已)?(?:搜索|检索|查找|抓取|查询|浏览)|search(?:ing)?|grep(?:ping)?|glob(?:bing)?|find(?:ing)?|fetch(?:ing)?|brows(?:e|ing))/i;
    const LEAD_READ_RE = /^(?:(?:正在|已)?(?:读取|查看|探索|核查|核对|检查|扫描|审计)|read(?:ing)?|view(?:ing)?|explor(?:e|ing)|inspect(?:ing)?|check(?:ing)?)/i;
    const LEAD_THINK_RE = /^(?:(?:正在|已)?(?:思考|推理|规划|分析|排查|定位|设计)|think(?:ing)?|thought|reason(?:ing)?|plan(?:ning)?|analyz(?:e|ing))/i;
    const LEAD_WRITE_RE = /^(?:(?:正在|已)?(?:写入|编辑|修改|重构|修复|补齐|重写|适配|优化)|writ(?:e|ing)|edit(?:ing)?|updat(?:e|ing)|creat(?:e|ing)|patch(?:ing)?|fix(?:ing)?)/i;

    const classifyActivity = (rawText) => {
      const t = (rawText || "").trim();
      if (!t || DEFAULT_ONLY_RE.test(t)) return "default";
      if (LEAD_COMPOSE_RE.test(t)) return "compose";
      if (LEAD_CODE_RE.test(t)) return "code";
      if (LEAD_SEARCH_RE.test(t)) return "search";
      if (LEAD_READ_RE.test(t)) return "read";
      if (LEAD_THINK_RE.test(t)) return "think";
      if (LEAD_WRITE_RE.test(t)) return "write";
      if (COMPOSE_RE.test(t)) return "compose";
      if (CODE_RE.test(t)) return "code";
      if (SEARCH_RE.test(t)) return "search";
      if (READ_RE.test(t)) return "read";
      if (WRITE_RE.test(t)) return "write";
      if (THINK_RE.test(t)) return "think";
      return "think";
    };

    const PAST_TOOL_RE = /^(?:ran|read|edited|searched|explored|worked|updated|created|deleted|checked|listed|viewed|wrote|finished|completed|built|tested|installed|已)\b/i;
    const GENERIC_THINK_RE = /^(?:thinking|working|reasoning|planning|thought|思考中|正在思考|推理中|处理中|생각 중)[\s.…]*$/i;
    const inferContextActivity = (page, el) => {
      const scope = (el && el.closest && (el.closest("[data-virtualized-turn]") || el.closest("[data-turn-transcript]"))) || (page && page.querySelector("[data-turn-transcript]"));
      if (!scope || !scope.querySelectorAll) return "";
      const items = scope.querySelectorAll("[data-activity-text-slot], [data-turn-disclosure-button], [data-turn-activity-window] button");
      for (let i = items.length - 1; i >= 0 && i >= items.length - 6; i--) {
        const node = items[i];
        if (node === el || (el && node.contains(el))) continue;
        const s = (node.textContent || "").trim();
        if (!s || GENERIC_THINK_RE.test(s) || /^worked\b/i.test(s)) continue;
        const c = classifyActivity(s);
        if (c && c !== "think" && c !== "default") return c;
      }
      return "";
    };

    const classifyWithContext = (rawText, page, el, now) => {
      const base = classifyActivity(rawText);
      const t = (rawText || "").trim();
      if (base !== "think" && base !== "default") return base;
      if (!GENERIC_THINK_RE.test(t) && t) return base;
      const ctxAct = inferContextActivity(page, el);
      if (!ctxAct) return base;
      const phase = Math.floor(now / 4200) % 2;
      return phase === 1 ? ctxAct : "think";
    };

    const VALID_BODIES = new Set(["default", "think", "search", "read", "code", "write", "compose", "blocked"]);
    const normalizeBody = (b) => (VALID_BODIES.has(b) ? b : "default");

    const tracked = new Set();
    const markMeta = new WeakMap();
    const lastLeftByCid = new Map();
    let lastThreadCid = "";
    let switchedIntoCidAt = 0;
    let lastProseCid = "";
    let lastProseLen = 0;
    let lastProseGrewAt = 0;
    let lastAnsNode = null;

    const sheetKeyOf = (kind, body) => (kind === "grow" ? "grow" : body + "." + (kind === "tail" ? "loop" : kind));

    const nextStageAfter = (kind, body, wanted) => {
      if (kind === "grow") return { kind: "in", body: wanted };
      if (kind === "in") return { kind: "loop", body };
      if (kind === "tail") return body === wanted ? { kind: "loop", body } : { kind: "out", body };
      if (kind === "out") return { kind: "in", body: wanted };
      return body === wanted ? { kind: "loop", body } : { kind: "out", body };
    };

    const getStripAnim = (strip) => {
      if (!strip || typeof strip.getAnimations !== "function") return null;
      const list = strip.getAnimations();
      for (let i = 0; i < list.length; i++) {
        const nm = list[i].animationName || "";
        if (nm === "cd-wm-play-a" || nm === "cd-wm-play-b") return list[i];
      }
      return list[0] || null;
    };

    const readCurrentStageMs = (meta) => {
      if (!meta) return 0;
      const activeLayer = meta.layers && meta.layers[meta.activeSlot];
      const strip = activeLayer && activeLayer.querySelector(".cd-wm-strip");
      const anim = getStripAnim(strip);
      if (anim && typeof anim.currentTime === "number" && Number.isFinite(anim.currentTime)) {
        return Math.max(0, anim.currentTime);
      }
      return Math.max(0, performance.now() - (meta.stageStartedAt || performance.now()));
    };

    const snapAnimToFrameGrid = (strip, seekMs) => {
      const anim = getStripAnim(strip);
      if (!anim) return;
      if (seekMs > 0) {
        try {
          anim.currentTime = seekMs;
        } catch {}
      }
      if (anim.ready && typeof anim.ready.then === "function") {
        anim.ready
          .then(() => {
            if (!strip.isConnected) return;
            if (typeof anim.startTime === "number" && typeof anim.currentTime === "number") {
              const originMod = (typeof performance !== "undefined" && performance.timeOrigin ? performance.timeOrigin : 0) % 100;
              const n = originMod + anim.startTime + 0.5;
              const residual = n - Math.floor(n / FRAME_MS) * FRAME_MS - 0.5;
              if (residual > 0.5) anim.currentTime = Number(anim.currentTime) + residual;
            }
          })
          .catch(() => {});
      }
    };

    const ensureDualLayers = (el) => {
      let layerA = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="a"]');
      let layerB = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="b"]');
      if (!layerA || !layerB) {
        el.innerHTML = MARK_INNER;
        layerA = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="a"]');
        layerB = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="b"]');
      }
      return { a: layerA, b: layerB };
    };

    const stageLayerPaint = (layer, key, totalFrames, playFrames, startFrame, isLoop) => {
      if (!layer) return null;
      decodeOneSheet(key);
      const url = SHEET_URLS[key] || SHEET_URLS["default.loop"];
      const strip = layer.querySelector(".cd-wm-strip");
      if (!strip) return null;
      if (layer._cdSheetKey !== key) {
        strip.style.backgroundImage = 'url("' + url + '")';
        layer._cdSheetKey = key;
      }
      const fullH = totalFrames * 20;
      const startPx = -(startFrame * 20);
      const endPx = -((startFrame + Math.max(1, playFrames) - 1) * 20);
      const durMs = Math.max(34, Math.round(playFrames * FRAME_MS));
      layer.style.setProperty("--cd-wm-h", fullH + "px");
      layer.style.setProperty("--cd-wm-start", startPx + "px");
      layer.style.setProperty("--cd-wm-end", endPx + "px");
      layer.style.setProperty("--cd-wm-dur", durMs + "ms");
      layer.style.setProperty("--cd-wm-ease", `steps(${Math.max(2, playFrames)}, jump-none)`);
      layer.style.setProperty("--cd-wm-iter", isLoop ? "infinite" : "1");
      return strip;
    };

    const prewarmStandbySlot = (meta, kind, body) => {
      if (!meta || !meta.layers) return;
      const next = nextStageAfter(kind, body, meta.wanted);
      const nextKey = sheetKeyOf(next.kind, next.body);
      const nextInfo = SHEETS[nextKey] || SHEETS["default.loop"];
      const standbyKey = meta.activeSlot === "a" ? "b" : "a";
      const standbyLayer = meta.layers[standbyKey];
      if (!standbyLayer) return;
      standbyLayer.removeAttribute("data-cd-wm-active");
      standbyLayer.removeAttribute("data-cd-wm-fade");
      standbyLayer.removeAttribute("data-cd-wm-play");
      stageLayerPaint(standbyLayer, nextKey, nextInfo.frames, nextInfo.frames, 0, next.kind === "loop");
    };

    const bindStripEvents = (el, meta) => {
      if (meta.eventsBound || !meta.layers) return;
      meta.eventsBound = true;
      const onEnd = (ev) => {
        const layer = ev.currentTarget.closest(".cd-wm-layer");
        if (!layer || layer.getAttribute("data-cd-wm-active") !== "1") return;
        if (ev.animationName !== "cd-wm-play-a" && ev.animationName !== "cd-wm-play-b") return;
        if (!el.isConnected || meta.stage === "loop" || meta.stage === "depart") return;
        advanceFromCompletedStage(el, meta);
      };
      const onIter = (ev) => {
        const layer = ev.currentTarget.closest(".cd-wm-layer");
        if (!layer || layer.getAttribute("data-cd-wm-active") !== "1") return;
        if (ev.animationName !== "cd-wm-play-a" && ev.animationName !== "cd-wm-play-b") return;
        if (!el.isConnected || meta.stage !== "loop") return;
        if (meta.wanted !== meta.body && meta.exitOnIteration) {
          meta.exitOnIteration = false;
          enterStage(el, meta, "out", meta.body, 0, false);
        }
      };
      for (const k of ["a", "b"]) {
        const strip = meta.layers[k] && meta.layers[k].querySelector(".cd-wm-strip");
        if (strip) {
          strip.addEventListener("animationend", onEnd);
          strip.addEventListener("animationiteration", onIter);
        }
      }
    };

    function advanceFromCompletedStage(el, meta) {
      cancelTimer(meta.timer);
      meta.timer = 0;
      const next = nextStageAfter(meta.stage, meta.body, meta.wanted);
      enterStage(el, meta, next.kind, next.body, 0, false);
    }

    const scheduleSeamExit = (el, meta) => {
      if (meta.stage !== "loop" || meta.body === meta.wanted) return;
      cancelTimer(meta.seamTimer);
      meta.seamTimer = 0;
      const key = sheetKeyOf("loop", meta.body);
      const info = SHEETS[key] || SHEETS["default.loop"];
      if (meta.body === "blocked" || meta.wanted === "blocked" || info.held) {
        meta.exitOnIteration = false;
        enterStage(el, meta, "out", meta.body, 0, false);
        return;
      }
      prewarmStandbySlot(meta, "loop", meta.body);
      const loopDur = info.frames * FRAME_MS;
      const curMs = readCurrentStageMs(meta) % loopDur;
      if (info.seams && info.seams.length) {
        let nextSeamMs = -1;
        for (let i = 0; i < info.seams.length; i++) {
          const sMs = info.seams[i] * FRAME_MS;
          if (sMs > curMs + 45) {
            nextSeamMs = sMs;
            break;
          }
        }
        if (nextSeamMs > 0) {
          meta.exitOnIteration = false;
          meta.seamTimer = armTimer(() => {
            meta.seamTimer = 0;
            if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
            enterStage(el, meta, "out", meta.body, 0, false);
          }, Math.max(16, Math.round(nextSeamMs - curMs)));
          return;
        }
        meta.exitOnIteration = true;
        meta.seamTimer = armTimer(() => {
          meta.seamTimer = 0;
          if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
          meta.exitOnIteration = false;
          enterStage(el, meta, "out", meta.body, 0, false);
        }, Math.max(32, Math.round(loopDur - curMs + 90)));
        return;
      }
      const remainMs = loopDur - curMs;
      if (remainMs <= TAIL_REMAIN_THRESHOLD_MS || info.frames <= TAIL_FRAMES + 4) {
        meta.exitOnIteration = true;
        meta.seamTimer = armTimer(() => {
          meta.seamTimer = 0;
          if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
          meta.exitOnIteration = false;
          enterStage(el, meta, "out", meta.body, 0, false);
        }, Math.max(32, Math.round(remainMs + 90)));
        return;
      }
      const bodyElapsed = performance.now() - (meta.bodyStartedAt || meta.stageStartedAt);
      if (bodyElapsed < MIN_TAIL_ELAPSED_MS) {
        const holdMs = Math.min(remainMs - TAIL_REMAIN_THRESHOLD_MS, MIN_TAIL_ELAPSED_MS - bodyElapsed);
        meta.seamTimer = armTimer(() => {
          meta.seamTimer = 0;
          if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
          scheduleSeamExit(el, meta);
        }, Math.max(24, Math.round(holdMs)));
        return;
      }
      meta.exitOnIteration = false;
      enterStage(el, meta, "tail", meta.body, 0, true);
    };

    function enterStage(el, meta, kind, body, seekMs, crossfadeTail) {
      cancelTimer(meta.timer);
      cancelTimer(meta.seamTimer);
      meta.timer = 0;
      meta.seamTimer = 0;
      meta.exitOnIteration = false;
      meta.layers = ensureDualLayers(el);
      bindStripEvents(el, meta);

      const key = sheetKeyOf(kind, body);
      const info = SHEETS[key] || SHEETS["default.loop"];
      const totalFrames = info.frames;
      const isTail = kind === "tail";
      const startFrame = isTail ? Math.max(0, totalFrames - TAIL_FRAMES) : 0;
      const playFrames = isTail ? totalFrames - startFrame : totalFrames;

      const prevSlot = meta.activeSlot;
      const prevLayer = prevSlot ? meta.layers[prevSlot] : null;
      const useSameSlot = !prevLayer || (!crossfadeTail && prevLayer._cdSheetKey === key && meta.stage !== kind);
      const nextSlot = useSameSlot ? prevSlot || "a" : prevSlot === "a" ? "b" : "a";
      const nextLayer = meta.layers[nextSlot];
      const otherLayer = meta.layers[nextSlot === "a" ? "b" : "a"];

      if (crossfadeTail && prevLayer && prevLayer !== nextLayer) {
        const curMs = readCurrentStageMs(meta) % (totalFrames * FRAME_MS);
        const frozenFrame = Math.min(totalFrames - 1, Math.floor(curMs / FRAME_MS));
        prevLayer.removeAttribute("data-cd-wm-play");
        prevLayer.removeAttribute("data-cd-wm-fade");
        prevLayer.setAttribute("data-cd-wm-active", "1");
        prevLayer.style.setProperty("--cd-wm-start", -(frozenFrame * 20) + "px");
        prevLayer.style.setProperty("--cd-wm-end", -(frozenFrame * 20) + "px");
        if (meta.fadeCleanupTimer) cancelTimer(meta.fadeCleanupTimer);
        meta.fadeCleanupTimer = armTimer(() => {
          meta.fadeCleanupTimer = 0;
          if (prevLayer && prevLayer !== meta.layers[meta.activeSlot]) {
            prevLayer.removeAttribute("data-cd-wm-active");
          }
        }, 340);
      } else if (otherLayer) {
        otherLayer.removeAttribute("data-cd-wm-active");
        otherLayer.removeAttribute("data-cd-wm-fade");
        otherLayer.removeAttribute("data-cd-wm-play");
      }

      const strip = stageLayerPaint(nextLayer, key, totalFrames, playFrames, startFrame, kind === "loop");
      const nextParity = meta.parity === "a" ? "b" : "a";
      meta.parity = nextParity;
      meta.activeSlot = nextSlot;
      if (meta.body !== body || kind === "in" || kind === "grow") {
        meta.bodyStartedAt = performance.now() - (seekMs || 0);
      }
      meta.stage = kind;
      meta.body = body;
      meta.sheetKey = key;
      meta.stageStartedAt = performance.now() - (seekMs || 0);

      nextLayer.setAttribute("data-cd-wm-active", "1");
      nextLayer.setAttribute("data-cd-wm-stage", kind);
      if (crossfadeTail) nextLayer.setAttribute("data-cd-wm-fade", "1");
      else nextLayer.removeAttribute("data-cd-wm-fade");

      if (info.held && kind === "loop") {
        nextLayer.removeAttribute("data-cd-wm-play");
        nextLayer.setAttribute("data-cd-wm-held", "1");
      } else {
        nextLayer.removeAttribute("data-cd-wm-held");
        nextLayer.setAttribute("data-cd-wm-play", nextParity);
      }

      el.setAttribute("data-cd-dot-state", body);
      el.setAttribute("data-cd-dot-stage", kind);

      if (strip && !(info.held && kind === "loop")) {
        const durMs = playFrames * FRAME_MS;
        const clampedSeek = kind === "loop" ? (seekMs || 0) % durMs : Math.min(Math.max(0, seekMs || 0), Math.max(0, durMs - FRAME_MS));
        snapAnimToFrameGrid(strip, clampedSeek);
      }

      if (!crossfadeTail) prewarmStandbySlot(meta, kind, body);

      if (kind === "grow" || kind === "in" || kind === "out" || kind === "tail") {
        const remainDur = Math.max(32, Math.round(playFrames * FRAME_MS - (seekMs || 0)));
        meta.timer = armTimer(() => {
          meta.timer = 0;
          if (!el.isConnected || meta.stage !== kind) return;
          advanceFromCompletedStage(el, meta);
        }, remainDur + 110);
      } else if (kind === "loop" && meta.wanted !== meta.body) {
        scheduleSeamExit(el, meta);
      }
    }

    const snapshotMetaForHandover = (meta, now) => {
      if (!meta || meta.stage === "depart") return null;
      return {
        leftAt: now,
        kind: meta.stage === "tail" ? "out" : meta.stage,
        body: meta.body || meta.wanted || "think",
        ms: meta.stage === "tail" ? 0 : readCurrentStageMs(meta)
      };
    };

    const trackDot = (el, targetActivity, isBlocked) => {
      if (!el) return;
      warmSheets();
      const wanted = isBlocked === true ? "blocked" : normalizeBody(targetActivity);
      let meta = markMeta.get(el);
      const now = performance.now();
      if (!meta) {
        const cid = _bus.getActiveThreadId() || "home";
        const prev = lastLeftByCid.get(cid);
        if (prev) lastLeftByCid.delete(cid);
        const canHandover = Boolean(prev && now - prev.leftAt <= HANDOVER_MS && prev.body);
        meta = {
          stage: "grow",
          body: wanted,
          wanted,
          sheetKey: "",
          parity: "b",
          activeSlot: "a",
          layers: null,
          eventsBound: false,
          exitOnIteration: false,
          stageStartedAt: now,
          bodyStartedAt: now,
          timer: 0,
          seamTimer: 0,
          fadeCleanupTimer: 0,
          cid
        };
        markMeta.set(el, meta);
        if (canHandover) {
          const elapsed = Math.max(0, now - prev.leftAt);
          enterStage(el, meta, prev.kind || "loop", normalizeBody(prev.body), (prev.ms || 0) + elapsed, false);
        } else if (wanted === "blocked") {
          enterStage(el, meta, "in", "blocked", 0, false);
        } else if (switchedIntoCidAt > 0 && now - switchedIntoCidAt < 650) {
          enterStage(el, meta, "loop", wanted, 0, false);
        } else {
          enterStage(el, meta, "grow", wanted, 0, false);
        }
      } else {
        meta.wanted = wanted;
        if (meta.stage === "depart") {
          enterStage(el, meta, "in", wanted, 0, false);
        } else if (meta.stage === "loop" && meta.body !== wanted) {
          scheduleSeamExit(el, meta);
        } else if (meta.stage === "loop" && meta.body === wanted) {
          meta.exitOnIteration = false;
          if (meta.seamTimer) {
            cancelTimer(meta.seamTimer);
            meta.seamTimer = 0;
          }
        } else if (meta.stage === "grow" || meta.stage === "out") {
          prewarmStandbySlot(meta, meta.stage, meta.body);
        }
      }
      tracked.add(el);
    };

    const departDot = (dot, immediateHandover) => {
      const meta = markMeta.get(dot);
      const now = performance.now();
      const cid = (meta && meta.cid) || _bus.getActiveThreadId() || "home";
      if (meta && meta.stage !== "depart") {
        const snap = snapshotMetaForHandover(meta, now);
        if (snap) lastLeftByCid.set(cid, snap);
      }
      tracked.delete(dot);
      if (meta) {
        cancelTimer(meta.timer);
        cancelTimer(meta.seamTimer);
        cancelTimer(meta.fadeCleanupTimer);
        meta.timer = 0;
        meta.seamTimer = 0;
        meta.fadeCleanupTimer = 0;
      }
      if (!dot.isConnected) return;
      if (immediateHandover) {
        dot.remove();
        return;
      }
      if (dot.getAttribute("data-cd-dot-stage") === "depart") return;
      dot.setAttribute("data-cd-dot-stage", "depart");
      if (meta) meta.stage = "depart";
      armTimer(() => {
        if (dot.isConnected) dot.remove();
      }, DEPART_MS + 20);
    };

    const WORKING_LABELS = { en: "Thinking", "zh-CN": "思考中", "zh-TW": "思考中", ja: "思考中", ko: "생각 중" };
    const readWorkingLabel = () => WORKING_LABELS[_bus.getLocale()] || "Thinking";

    const makeInstantEl = () => {
      const wrap = document.createElement("div");
      wrap.className = "cd-instant-wrap";
      wrap.setAttribute("data-cdx-ui", "1");
      wrap.setAttribute("data-cd-instant-loading", "1");
      wrap.innerHTML =
        '<div class="cd-instant-row">' +
        '<span class="cd-dot-ind" data-cdx-ui="1" aria-hidden="true">' + MARK_INNER + "</span>" +
        '<span class="cd-shimmer-text">' + readWorkingLabel() + "</span>" +
        "</div>";
      return wrap;
    };

    const isIconSlotCandidate = (el) => {
      if (!el || el.nodeType !== 1 || el.classList.contains("cd-dot-ind")) return false;
      const r = el.getBoundingClientRect();
      if (r.width > 48 || r.height > 48) return false;
      if (el.querySelector("svg")) return true;
      return r.width > 0 && r.width <= 36 && r.height > 0 && r.height <= 36 && !(el.textContent || "").trim();
    };

    const resolveDotMount = (el) => {
      if (!el || el.nodeType !== 1) return null;
      if (el.closest("[data-cd-instant-loading], [data-composer-body]")) return null;
      const cls = typeof el.className === "string" ? el.className : "";
      if (el.classList.contains("sr-only") || cls.includes("KeyboardAnnouncement")) return null;
      const r = el.getBoundingClientRect();
      if (r.width <= 2 || r.height <= 2) return null;

      const isSafeFlexHost = (node) => {
        if (!node || node.nodeType !== 1) return false;
        const cs = getComputedStyle(node);
        if (cs.display === "grid" || cs.display === "inline-grid") return false;
        if (cs.justifyContent === "space-between" || cs.justifyContent === "space-around" || cs.justifyContent === "space-evenly") return false;
        return true;
      };

      const findSiblingIcon = (node, outer) => {
        const p1 = node && node.previousElementSibling;
        if (isIconSlotCandidate(p1)) return p1;
        const p2 = node && node.parentElement && node.parentElement.previousElementSibling;
        if (isIconSlotCandidate(p2)) return p2;
        if (outer && outer.firstElementChild && outer.firstElementChild !== node && isIconSlotCandidate(outer.firstElementChild)) {
          return outer.firstElementChild;
        }
        return null;
      };

      const textSlot = el.querySelector("[data-activity-text-slot]");
      if (textSlot) {
        const iconSlot = findSiblingIcon(textSlot, el);
        if (iconSlot) {
          return { host: iconSlot, mode: "icon-slot", textEl: textSlot };
        }
        if (isSafeFlexHost(el)) {
          return { host: el, mode: "before-node", before: textSlot, textEl: textSlot };
        }
        return { host: textSlot, mode: "inline-row", textEl: textSlot };
      }

      if (el.hasAttribute("data-response-starting")) {
        const outer = el.parentElement;
        const iconSlot = findSiblingIcon(el, outer);
        if (iconSlot) {
          return { host: iconSlot, mode: "icon-slot", textEl: el };
        }
        if (outer && outer.getBoundingClientRect().height <= 80 && isSafeFlexHost(outer)) {
          return { host: outer, mode: "before-node", before: el, textEl: el };
        }
        return { host: el, mode: "inline-row", textEl: el };
      }

      if (el.hasAttribute("data-shimmer-visibility-root")) {
        const textCol = el.parentElement;
        const outerRow = textCol && textCol.parentElement;
        const iconSlot = findSiblingIcon(el, outerRow) || findSiblingIcon(textCol, outerRow);
        if (iconSlot) {
          return { host: iconSlot, mode: "icon-slot", textEl: el };
        }
        if (outerRow && !outerRow.hasAttribute("data-turn-transcript") && outerRow.getBoundingClientRect().height <= 64 && isSafeFlexHost(outerRow)) {
          return { host: outerRow, mode: "before-node", before: textCol, textEl: el };
        }
        if (textCol && isSafeFlexHost(textCol)) {
          return { host: textCol, mode: "before-node", before: el, textEl: el };
        }
        return { host: el, mode: "inline-row", textEl: el };
      }

      if (el.closest("[data-shimmer-visibility-root]")) return null;
      if (!isSafeFlexHost(el)) return null;
      return { host: el, mode: "inline-row", textEl: el };
    };

    const restoreHostNativeIcons = (host) => {
      if (!host || !host.isConnected) return;
      host.removeAttribute("data-cd-dot-host");
      host.removeAttribute("data-cd-status-wrap");
      host.removeAttribute("data-cd-status-row");
      host.querySelectorAll('[data-cd-native-ic="1"]').forEach((el) => el.removeAttribute("data-cd-native-ic"));
    };

    const pruneTracked = () => {
      const now = performance.now();
      for (const dot of [...tracked]) {
        if (dot.isConnected) continue;
        const meta = markMeta.get(dot);
        if (meta) {
          const cid = meta.cid || _bus.getActiveThreadId() || "home";
          const snap = snapshotMetaForHandover(meta, now);
          if (snap) lastLeftByCid.set(cid, snap);
          cancelTimer(meta.timer);
          cancelTimer(meta.seamTimer);
          cancelTimer(meta.fadeCleanupTimer);
          meta.timer = 0;
          meta.seamTimer = 0;
          meta.fadeCleanupTimer = 0;
        }
        tracked.delete(dot);
      }
    };

    const resolvedMountCache = new WeakMap();
    const resolveDotMountFast = (el) => {
      const cached = resolvedMountCache.get(el);
      if (cached && cached.host && cached.host.isConnected && cached.host.querySelector(":scope > .cd-dot-ind")) {
        return cached;
      }
      const next = resolveDotMount(el);
      if (next && next.host) resolvedMountCache.set(el, next);
      return next;
    };

    const syncStatuses = () => {
      if (document.hidden) return;
      pruneTracked();
      const page = _bus.getActivePage();
      if (!page || !page.querySelectorAll) return;
      const now = performance.now();
      const cid = _bus.getActiveThreadId() || "home";
      if (cid !== lastThreadCid) {
        lastThreadCid = cid;
        switchedIntoCidAt = now;
      }
      const hasApproval = Boolean(page.querySelector("[data-composer-request-card]"));
      const isRunning = Boolean(
        page.querySelector(
          '[data-composer-body] button[aria-label*="stop" i]:not(:disabled), [data-composer-body] button[aria-label*="cancel" i]:not(:disabled), [data-composer-body] button[aria-label*="停止"]:not(:disabled), [data-composer-body] button[aria-label*="中止"]:not(:disabled), [data-composer-body] button[aria-label*="중지"]:not(:disabled), [data-composer-rows] button.bg-neutral-solid:not(:disabled)'
        )
      );
      if (isRunning && !decodeScheduled) warmSheets();
      const liveRows = page.querySelectorAll(
        isRunning
          ? '[data-shimmer-visibility-root], [data-response-starting][role="status"], [data-turn-transcript] [role="status"], [data-virtualized-turn]:last-child [data-turn-activity-window] [data-activity-text-slot]'
          : '[data-shimmer-visibility-root], [data-response-starting][role="status"]'
      );
      const activeHosts = new Set();

      for (let i = 0; i < liveRows.length; i++) {
        const el = liveRows[i];
        const rawSlotTxt = (el.textContent || "").trim();
        if (
          el.hasAttribute("data-activity-text-slot") &&
          !el.hasAttribute("data-shimmer-visibility-root") &&
          !el.querySelector("[data-shimmer-visibility-root]") &&
          PAST_TOOL_RE.test(rawSlotTxt)
        ) {
          continue;
        }
        const mount = resolveDotMountFast(el);
        if (!mount || !mount.host || activeHosts.has(mount.host)) continue;
        const txt = ((mount.textEl && mount.textEl.textContent) || el.textContent || "").trim();
        if (!txt) continue;
        activeHosts.add(mount.host);

        if (mount.mode === "icon-slot") {
          if (mount.host.getAttribute("data-cd-dot-host") !== "1") mount.host.setAttribute("data-cd-dot-host", "1");
          const ch = mount.host.children;
          for (let k = 0; k < ch.length; k++) {
            const c = ch[k];
            if (!c.classList.contains("cd-dot-ind") && c.getAttribute("data-cd-native-ic") !== "1") {
              c.setAttribute("data-cd-native-ic", "1");
            }
          }
        } else if (mount.mode === "before-node") {
          if (mount.host.getAttribute("data-cd-status-wrap") !== "1") mount.host.setAttribute("data-cd-status-wrap", "1");
        } else {
          if (mount.host.getAttribute("data-cd-status-row") !== "1") mount.host.setAttribute("data-cd-status-row", "1");
        }

        let dot = mount.host.querySelector(":scope > .cd-dot-ind");
        if (!dot) {
          dot = document.createElement("span");
          dot.className = "cd-dot-ind";
          dot.setAttribute("data-cdx-ui", "1");
          dot.setAttribute("aria-hidden", "true");
          dot.innerHTML = MARK_INNER;
          if (mount.mode === "before-node" && mount.before && mount.before.parentElement === mount.host) {
            mount.host.insertBefore(dot, mount.before);
          } else {
            mount.host.insertBefore(dot, mount.host.firstChild);
          }
        }
        const blocked = hasApproval && /^(?:waiting|needs|awaiting|等待|待機|대기|需要|確認待ち|승인 대기)/i.test(txt);
        trackDot(dot, classifyWithContext(txt, page, el, now), blocked);
      }

      page.querySelectorAll('[data-cd-dot-host="1"] > .cd-dot-ind, [data-cd-status-wrap="1"] > .cd-dot-ind, [data-cd-status-row="1"] > .cd-dot-ind').forEach((dot) => {
        const host = dot.parentElement;
        if (!activeHosts.has(host)) {
          restoreHostNativeIcons(host);
          departDot(dot, activeHosts.size > 0);
        }
      });

      const transcript = page.querySelector("[data-turn-transcript]");
      const existingInstant = page.querySelector("[data-cd-instant-loading]");
      if (cid !== lastProseCid) {
        lastProseCid = cid;
        lastProseLen = 0;
        lastProseGrewAt = 0;
        lastAnsNode = null;
      }
      if (isRunning && activeHosts.size === 0 && !hasApproval && transcript) {
        const answers = transcript.querySelectorAll('[data-turn-response="answer"], [data-local-conversation-final-assistant="true"]');
        const lastAns = answers.length ? answers[answers.length - 1] : null;
        if (lastAns !== lastAnsNode) {
          lastAnsNode = lastAns;
          lastProseLen = 0;
          lastProseGrewAt = 0;
        }
        const curLen = lastAns ? (lastAns.textContent || "").length : 0;
        if (curLen > lastProseLen) {
          if (lastProseLen > 0) lastProseGrewAt = now;
          lastProseLen = curLen;
        }
      } else if (!isRunning) {
        lastProseLen = 0;
        lastProseGrewAt = 0;
        lastAnsNode = null;
      }
      const isStreamingProse = isRunning && lastProseLen > 0 && now - lastProseGrewAt < 1200;
      const needInstant = isRunning && activeHosts.size === 0 && !hasApproval && !isStreamingProse && Boolean(transcript);
      if (needInstant) {
        const instAct = classifyWithContext("", page, transcript, now);
        if (!existingInstant) {
          const inst = makeInstantEl();
          transcript.appendChild(inst);
          const d = inst.querySelector(".cd-dot-ind");
          if (d) trackDot(d, instAct, false);
        } else {
          const d = existingInstant.querySelector(".cd-dot-ind");
          if (d) trackDot(d, instAct, false);
        }
      } else if (existingInstant) {
        const prevDot = existingInstant.querySelector(".cd-dot-ind");
        const prevMeta = prevDot ? markMeta.get(prevDot) : null;
        const snap = snapshotMetaForHandover(prevMeta, performance.now());
        if (snap) lastLeftByCid.set(cid, snap);
        existingInstant.remove();
      }
    };

    _bus.statusKick = syncStatuses;
    _bus.slowTicks.push(syncStatuses);
    _bus.visHandlers.push(syncStatuses);
    _bus.langHandlers.push(() => {
      const lbl = readWorkingLabel();
      document.querySelectorAll(".cd-instant-row .cd-shimmer-text").forEach((el) => {
        if (el.textContent !== lbl) el.textContent = lbl;
      });
    });

    window.__cdDots = {
      active: () => tracked.size,
      sheets: () => Object.keys(SHEET_URLS).length,
      list: () => {
        const out = [];
        for (const d of tracked) {
          const m = markMeta.get(d);
          if (m) out.push({ stage: m.stage, body: m.body, wanted: m.wanted, sheet: m.sheetKey, connected: d.isConnected });
        }
        return out;
      }
    };

    armTimer(() => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => warmSheets(), { timeout: 2500 });
      } else {
        warmSheets();
      }
    }, 1200);
    syncStatuses();

    onClean(() => {
      for (const id of timers) window.clearTimeout(id);
      timers.clear();
      tracked.clear();
      predecoded.length = 0;
      decodedKeys.clear();
      lastLeftByCid.clear();
      lastAnsNode = null;
      try {
        delete window.__cdDots;
      } catch {}
      document.querySelectorAll(".cd-dot-ind, [data-cd-instant-loading]").forEach((el) => el.remove());
      document.querySelectorAll('[data-cd-native-ic="1"]').forEach((el) => el.removeAttribute("data-cd-native-ic"));
      document.querySelectorAll('[data-cd-dot-host="1"], [data-cd-status-wrap="1"], [data-cd-status-row="1"]').forEach((el) => {
        el.removeAttribute("data-cd-dot-host");
        el.removeAttribute("data-cd-status-wrap");
        el.removeAttribute("data-cd-status-row");
      });
    });
  })();

/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  (function initNewDivider() {
    const LABEL = { en: "New", "zh-CN": "新消息", "zh-TW": "新訊息", ja: "新着", ko: "새 메시지" };
    const MAX_TRACKED = 60;
    const MIN_AWAY_MS = 1000;
    const seenTailByTid = new Map();
    let currentTid = "";
    let hiddenSince = document.hidden ? performance.now() : 0;
    let pendingCheckUntil = 0;
    let routeClearTimer = 0;
    let leaveTimer = 0;
    let activeDiv = null;
    let activeTurn = null;

    const headNormText = (el) => {
      if (!el) return "";
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let out = "";
      let node;
      while ((node = tw.nextNode()) && out.length < 44) {
        const s = (node.nodeValue || "").replace(/\s+/g, " ").trim();
        if (s) out += (out ? " " : "") + s;
      }
      return out.slice(0, 40);
    };

    const nodeFingerprint = (el) => {
      const kind = el.hasAttribute("data-user-message-bubble") ? "U" : "A";
      return kind + ":" + headNormText(el);
    };

    const getTurnNodes = (page) =>
      page.querySelectorAll('[data-user-message-bubble="true"], [data-turn-response="answer"], [data-local-conversation-final-assistant="true"]');

    const getTailFingerprints = (nodes) => {
      const len = nodes.length;
      if (!len) return [];
      const start = Math.max(0, len - 3);
      const fps = [];
      for (let i = start; i < len; i++) fps.push(nodeFingerprint(nodes[i]));
      return fps;
    };

    const saveSeen = (tid, fps, now) => {
      if (!tid || !fps.length) return;
      if (seenTailByTid.has(tid)) seenTailByTid.delete(tid);
      seenTailByTid.set(tid, { fps, lastAt: now });
      while (seenTailByTid.size > MAX_TRACKED) {
        const firstKey = seenTailByTid.keys().next().value;
        seenTailByTid.delete(firstKey);
      }
    };

    const findFirstNewAssistant = (nodes, prevFps) => {
      if (!nodes.length || !prevFps || !prevFps.length) return null;
      let matchIdx = -1;
      for (let k = prevFps.length - 1; k >= 0 && matchIdx < 0; k--) {
        const anchor = prevFps[k];
        if (!anchor) continue;
        for (let i = nodes.length - 1; i >= 0; i--) {
          if (nodeFingerprint(nodes[i]) === anchor) {
            matchIdx = i;
            break;
          }
        }
      }
      if (matchIdx < 0 || matchIdx >= nodes.length - 1) return null;
      for (let i = matchIdx + 1; i < nodes.length; i++) {
        if (!nodes[i].hasAttribute("data-user-message-bubble")) return nodes[i];
      }
      return null;
    };

    const clearDivider = (immediate) => {
      if (leaveTimer) {
        window.clearTimeout(leaveTimer);
        leaveTimer = 0;
      }
      const div = activeDiv;
      activeDiv = null;
      activeTurn = null;
      if (!div || !div.isConnected) return;
      if (immediate) {
        div.remove();
        return;
      }
      div.classList.add("cd-new-leaving");
      leaveTimer = window.setTimeout(() => {
        leaveTimer = 0;
        if (div.isConnected) div.remove();
      }, 190);
    };

    const insertDividerBefore = (target) => {
      if (!target || !target.parentElement) return;
      clearDivider(true);
      const vTurn = target.closest && target.closest("[data-virtualized-turn]");
      const useFloat = Boolean(vTurn && vTurn.parentElement);
      const anchor = useFloat ? vTurn : target;
      const div = document.createElement("div");
      div.className = "cd-new-divider";
      div.setAttribute("data-cdx-ui", "1");
      div.setAttribute("role", "separator");
      if (useFloat) {
        const mt = parseFloat(vTurn.style && vTurn.style.marginTop ? vTurn.style.marginTop : "0") || 0;
        div.setAttribute("data-cd-new-float", mt >= 20 ? "gap" : "top");
      }
      const lbl = LABEL[_bus.getLocale()] || LABEL.en;
      div.setAttribute("aria-label", lbl);
      div.innerHTML = `<div class="cd-new-track"><span class="cd-new-line cd-new-line-l"></span><span class="cd-new-label">${lbl}</span><span class="cd-new-line cd-new-line-r"></span></div>`;
      anchor.parentElement.insertBefore(div, anchor);
      activeDiv = div;
      activeTurn = useFloat ? vTurn : anchor;
    };

    const syncDivider = () => {
      if (document.hidden) return;
      const tid = _bus.getActiveThreadId();
      if (!tid) {
        if (!routeClearTimer) {
          routeClearTimer = window.setTimeout(() => {
            routeClearTimer = 0;
            if (!_bus.getActiveThreadId()) {
              currentTid = "";
              clearDivider(true);
            }
          }, 300);
        }
        return;
      }
      if (routeClearTimer) {
        window.clearTimeout(routeClearTimer);
        routeClearTimer = 0;
      }
      if (activeDiv && (!activeDiv.isConnected || (activeTurn && !activeTurn.isConnected))) {
        clearDivider(true);
      }
      const page = _bus.getActivePage();
      if (!page || !page.querySelectorAll) return;
      const nodes = getTurnNodes(page);
      const fps = getTailFingerprints(nodes);
      const now = performance.now();

      if (tid !== currentTid) {
        if (currentTid && seenTailByTid.has(currentTid)) {
          const old = seenTailByTid.get(currentTid);
          old.lastAt = now;
        }
        clearDivider(true);
        currentTid = tid;
        const prev = seenTailByTid.get(tid);
        const awayMs = prev ? now - prev.lastAt : 0;
        pendingCheckUntil = prev && awayMs >= MIN_AWAY_MS ? now + 1600 : 0;
      }

      const prev = seenTailByTid.get(tid);
      if (prev && nodes.length > 0 && now <= pendingCheckUntil) {
        const firstNew = findFirstNewAssistant(nodes, prev.fps);
        if (firstNew) {
          insertDividerBefore(firstNew);
          pendingCheckUntil = 0;
          saveSeen(tid, fps, now);
          return;
        }
      }

      if (fps.length > 0 && now > pendingCheckUntil) {
        saveSeen(tid, fps, now);
      }
    };

    const onVisWake = () => {
      const now = performance.now();
      if (document.hidden) {
        hiddenSince = now;
        return;
      }
      const hiddenDur = hiddenSince ? now - hiddenSince : 0;
      hiddenSince = 0;
      if (currentTid && hiddenDur >= MIN_AWAY_MS) {
        pendingCheckUntil = now + 1800;
      }
    };

    const onSendKey = (ev) => {
      if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing && ev.keyCode !== 229) {
        const ae = document.activeElement;
        if (!ae || !ae.closest || !ae.closest("[data-composer-input]")) return;
        if (ae.getAttribute && ae.getAttribute("aria-controls") && document.getElementById(ae.getAttribute("aria-controls"))) {
          return;
        }
        const compBody = ae.closest("[data-composer-body]");
        const hasContent =
          (ae.textContent || "").trim().length > 0 ||
          Boolean(compBody && compBody.hasAttribute("data-cd-paste-ready"));
        if (!hasContent) return;
        clearDivider(false);
      }
    };

    onSendKey.__cdxInternal = true;
    document.addEventListener("keydown", onSendKey, true);
    _bus.clearNewDivider = () => clearDivider(false);
    _bus.dividerKick = syncDivider;
    _bus.visHandlers.push(onVisWake);
    _bus.slowTicks.push(syncDivider);
    _bus.langHandlers.push(() => {
      if (activeDiv && activeDiv.isConnected) {
        const lbl = LABEL[_bus.getLocale()] || LABEL.en;
        activeDiv.setAttribute("aria-label", lbl);
        const lb = activeDiv.querySelector(".cd-new-label");
        if (lb) lb.textContent = lbl;
      }
    });

    syncDivider();

    onClean(() => {
      if (routeClearTimer) window.clearTimeout(routeClearTimer);
      if (leaveTimer) window.clearTimeout(leaveTimer);
      document.removeEventListener("keydown", onSendKey, true);
      seenTailByTid.clear();
      clearDivider(true);
    });
  })();

/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  (function initOfficialQuotaClean() {
    const removeLegacyRail = () => {
      document.querySelectorAll(".cd-rail, .cd-rail-btn").forEach((el) => el.remove());
      if (_rootEl.hasAttribute("data-cd-rail")) _rootEl.removeAttribute("data-cd-rail");
      if (_rootEl.hasAttribute("data-cd-rail-pad")) _rootEl.removeAttribute("data-cd-rail-pad");
    };

    removeLegacyRail();
    _bus.railKick = removeLegacyRail;

    onClean(() => {
      removeLegacyRail();
    });
  })();

/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  (function initObserverAndCleanup() {
    const Z_SKIP = 1;
    const Z_PROSE = 2;
    const Z_SIDEBAR = 4;
    const Z_COMPOSER = 8;
    const Z_TIMELINE = 16;
    const Z_SHELL = 32;

    let dShell = false;
    let dComp = false;
    let dCompUrgent = false;
    let dMsg = false;
    let dStatus = false;
    let dDiv = false;
    let dRail = false;
    let dStyle = false;
    let dLang = false;
    let dPop = false;
    const pendingImgRoots = new Set();
    let rafId = 0;
    let scrollDeferTimer = 0;
    let scrollQuietUntil = 0;
    let typingQuietUntil = 0;
    let sendActiveUntil = 0;
    let navQuietUntil = 0;
    let styleFlushTimer = 0;
    let sendMicroQueued = false;
    _bus.isTypingQuiet = () => performance.now() < typingQuietUntil;
    _bus.isScrollQuiet = () => performance.now() < scrollQuietUntil;
    _bus.isInteractionQuiet = () => {
      const until = scrollQuietUntil > typingQuietUntil ? scrollQuietUntil : typingQuietUntil;
      return performance.now() < until;
    };
    _bus.isStyleQuiet = () => {
      const now = performance.now();
      return now < navQuietUntil || now < sendActiveUntil || now < scrollQuietUntil || now < typingQuietUntil;
    };
    _bus.markNavQuiet = (ms) => {
      const next = performance.now() + (ms || 420);
      if (next > navQuietUntil) navQuietUntil = next;
    };
    _bus.markSendActive = () => {
      sendActiveUntil = performance.now() + 4000;
      scrollQuietUntil = 0;
      typingQuietUntil = 0;
      if (scrollDeferTimer) {
        window.clearTimeout(scrollDeferTimer);
        scrollDeferTimer = 0;
      }
    };

    const scheduleStyleFlush = (delayMs) => {
      if (styleFlushTimer) return;
      styleFlushTimer = window.setTimeout(() => {
        styleFlushTimer = 0;
        if (_bus.gen !== window.__cdxPatchGen) return;
        if (_bus.isStyleQuiet()) {
          scheduleStyleFlush(260);
          return;
        }
        dStyle = false;
        for (let i = 0; i < _bus.styleHandlers.length; i++) {
          try {
            _bus.styleHandlers[i]();
          } catch {}
        }
      }, delayMs || 220);
    };

    const queueSendMicro = () => {
      if (sendMicroQueued || document.hidden) return;
      sendMicroQueued = true;
      queueMicrotask(() => {
        sendMicroQueued = false;
        if (document.hidden || _bus.gen !== window.__cdxPatchGen) return;
        dMsg = false;
        if (typeof _bus.messageKick === "function") _bus.messageKick();
      });
    };

    let prevTarget = null;
    let prevZone = 0;

    const classifyZone = (el) => {
      if (!el || el.nodeType !== 1) return Z_SHELL;
      if (el === prevTarget) return prevZone;
      let z = Z_SHELL;
      if (
        el.closest(
          '[data-cdx-ui="1"], [data-thread-user-message-navigation-rail-list], [data-floating-navigation-rail-list], nav[aria-label="User messages"], [data-composer-input]'
        )
      ) {
        z = Z_SKIP;
      } else if (el.closest('[data-turn-response="answer"], [data-local-conversation-final-assistant], .MarkdownRoot-rZKhxa')) {
        z = Z_PROSE;
      } else if (el.closest("[data-virtualized-turn], [data-app-action-timeline-scroll], .thread-scroll-container")) {
        z = Z_TIMELINE;
      } else if (el.closest(".app-shell-left-panel")) {
        z = Z_SIDEBAR;
      } else if (el.closest("[data-composer-body]")) {
        z = Z_COMPOSER;
      }
      prevTarget = el;
      prevZone = z;
      return z;
    };

    const SCROLL_SCOPE_SEL =
      "[data-app-action-timeline-scroll], .thread-scroll-container, .scrollContainer-fG6qEo, .Navigation-bibgtK, [data-app-action-sidebar-scroll], [data-floating-navigation-rail-list]";

    let scrollClassTimer = 0;
    let activeScrollHost = null;
    let lastScrollEl = null;
    let lastScrollHost = null;
    let activeCompEl = null;

    const clearScrollingFlag = () => {
      if (scrollClassTimer) {
        window.clearTimeout(scrollClassTimer);
        scrollClassTimer = 0;
      }
      if (activeScrollHost) {
        if (activeScrollHost.isConnected) activeScrollHost.removeAttribute("data-cd-scrolling");
        activeScrollHost = null;
      }
    };

    const markScrollingActive = (host) => {
      if (!host || !host.isConnected) return;
      if (activeScrollHost && activeScrollHost !== host) {
        if (activeScrollHost.isConnected) activeScrollHost.removeAttribute("data-cd-scrolling");
        activeScrollHost = null;
      }
      if (!activeScrollHost) {
        activeScrollHost = host;
        host.setAttribute("data-cd-scrolling", "1");
      }
      if (scrollClassTimer) window.clearTimeout(scrollClassTimer);
      scrollClassTimer = window.setTimeout(() => {
        scrollClassTimer = 0;
        clearScrollingFlag();
      }, 150);
    };

    const resolveScrollHost = (t) => {
      if (!t || t.nodeType !== 1) return null;
      if (t === lastScrollEl) return lastScrollHost;
      lastScrollEl = t;
      lastScrollHost = t.matches(SCROLL_SCOPE_SEL) ? t : t.closest ? t.closest(SCROLL_SCOPE_SEL) : null;
      return lastScrollHost;
    };

    const onAnyScroll = (ev) => {
      const t = ev.target;
      if (!t || t === document || t.nodeType !== 1) return;
      if (performance.now() < sendActiveUntil) return;
      const host = t === lastScrollEl ? lastScrollHost : t.matches(SCROLL_SCOPE_SEL) ? t : null;
      if (host) {
        lastScrollEl = t;
        lastScrollHost = host;
        scrollQuietUntil = performance.now() + 180;
        markScrollingActive(host);
      }
    };

    const onAnyWheel = (ev) => {
      const t = ev.target;
      if (!t || t.nodeType !== 1) return;
      const host = resolveScrollHost(t);
      if (host) {
        scrollQuietUntil = performance.now() + 180;
        markScrollingActive(host);
      }
    };

    const onClearScrollOnInteract = () => {
      if (activeScrollHost) clearScrollingFlag();
    };
    onClearScrollOnInteract.__cdxInternal = true;

    const onCompFocusIn = (ev) => {
      const t = ev.target;
      activeCompEl = t && t.closest ? t.closest("[data-composer-input]") : null;
    };
    const onCompFocusOut = (ev) => {
      if (activeCompEl && (ev.target === activeCompEl || (ev.target && activeCompEl.contains(ev.target)))) {
        activeCompEl = null;
      }
    };

    const onTypingActivity = (ev) => {
      const t = ev.target;
      if (!t) return;
      const inComp = Boolean(
        (activeCompEl && (t === activeCompEl || activeCompEl.contains(t))) ||
          (t.closest && t.closest("[data-composer-input]"))
      );
      if (!inComp) return;
      if (ev.type === "keydown") {
        if (ev.key === "Enter" || ev.key === "Escape") {
          typingQuietUntil = 0;
          return;
        }
        if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      }
      typingQuietUntil = performance.now() + 450;
    };
    onTypingActivity.__cdxInternal = true;

    const onTypingPaste = (ev) => {
      const t = ev.target;
      if (t && t.closest && t.closest("[data-composer-input]")) {
        typingQuietUntil = 0;
      }
    };

    const flush = () => {
      rafId = 0;
      if (document.hidden || _bus.gen !== window.__cdxPatchGen) return;
      if (dPop) {
        dPop = false;
        if (typeof _bus.popoverKick === "function") _bus.popoverKick();
      }
      if (dCompUrgent) {
        dCompUrgent = false;
        dComp = false;
        if (typeof _bus.composerKick === "function") _bus.composerKick();
      }
      const now = performance.now();
      const quietUntil = scrollQuietUntil > typingQuietUntil ? scrollQuietUntil : typingQuietUntil;
      if (now < quietUntil) {
        if (!scrollDeferTimer) {
          scrollDeferTimer = window.setTimeout(() => {
            scrollDeferTimer = 0;
            if (!document.hidden && _bus.gen === window.__cdxPatchGen) scheduleFlush();
          }, Math.max(24, Math.ceil(quietUntil - now) + 12));
        }
        return;
      }
      if (dLang) {
        dLang = false;
        if (typeof _bus.invalidateLocale === "function") _bus.invalidateLocale();
        if (typeof _bus.fireLangHandlers === "function") _bus.fireLangHandlers();
      }
      if (dShell) {
        dShell = false;
        if (typeof _bus.shellKick === "function") _bus.shellKick();
      }
      if (dComp) {
        dComp = false;
        if (typeof _bus.composerKick === "function") _bus.composerKick();
      }
      if (dMsg) {
        dMsg = false;
        if (typeof _bus.messageKick === "function") _bus.messageKick();
      }
      if (pendingImgRoots.size > 0) {
        const roots = [...pendingImgRoots];
        pendingImgRoots.clear();
        if (typeof _bus.markAsyncImages === "function") {
          for (let i = 0; i < roots.length; i++) {
            if (roots[i] && roots[i].isConnected) _bus.markAsyncImages(roots[i]);
          }
        }
      }
      if (dStatus) {
        dStatus = false;
        if (typeof _bus.statusKick === "function") _bus.statusKick();
      }
      if (dDiv) {
        dDiv = false;
        if (typeof _bus.dividerKick === "function") _bus.dividerKick();
      }
      if (dRail) {
        dRail = false;
        if (typeof _bus.railKick === "function") _bus.railKick();
      }
      if (dStyle) {
        scheduleStyleFlush(220);
      }
    };

    const scheduleFlush = () => {
      if (rafId || document.hidden) return;
      rafId = requestAnimationFrame(flush);
    };

    let popMicroQueued = false;
    const queuePopMicro = () => {
      if (popMicroQueued || document.hidden) return;
      popMicroQueued = true;
      queueMicrotask(() => {
        popMicroQueued = false;
        if (document.hidden || _bus.gen !== window.__cdxPatchGen) return;
        dPop = false;
        if (typeof _bus.popoverKick === "function") _bus.popoverKick();
      });
    };

    let hiddenStyleTimer = 0;
    const scheduleHiddenStyleScan = () => {
      if (hiddenStyleTimer) return;
      hiddenStyleTimer = window.setTimeout(() => {
        hiddenStyleTimer = 0;
        if (_bus.gen !== window.__cdxPatchGen) return;
        if (typeof _bus.shellKick === "function") _bus.shellKick();
        if (typeof _bus.composerKick === "function") _bus.composerKick();
        scheduleStyleFlush(260);
      }, 180);
    };

    const rootObserver = new MutationObserver((records) => {
      if (document.hidden) {
        for (let i = 0; i < records.length; i++) {
          const t = records[i].target;
          const el = t && (t.nodeType === 1 ? t : t.parentElement);
          if (el && (el.tagName === "HEAD" || el.tagName === "STYLE" || el.tagName === "LINK")) {
            scheduleHiddenStyleScan();
            break;
          }
        }
        return;
      }
      if (typeof _bus.invalidateOverlayCache === "function") {
        let overlayInv = false;
        for (let i = 0; i < records.length; i++) {
          const rec = records[i];
          if (rec.type === "attributes") {
            const an = rec.attributeName;
            if (!overlayInv && (an === "data-state" || an === "hidden" || an === "aria-hidden" || an === "inert")) {
              _bus.invalidateOverlayCache();
              overlayInv = true;
            }
            continue;
          }
          if ((rec.addedNodes && rec.addedNodes.length) || (rec.removedNodes && rec.removedNodes.length)) {
            const tg = rec.target;
            const tgEl = tg && (tg.nodeType === 1 ? tg : tg.parentElement);
            if (tgEl && ((activeCompEl && (tgEl === activeCompEl || activeCompEl.contains(tgEl))) || (tgEl.closest && tgEl.closest("[data-composer-input]")))) {
              if (typeof _bus.invalidateCodeBlockCache === "function") {
                const checkNodes = (nl) => {
                  for (let k = 0; k < nl.length; k++) {
                    const n = nl[k];
                    if (n && n.nodeType === 1 && (n.tagName === "PRE" || (n.hasAttribute && n.hasAttribute("data-composer-code-block")))) {
                      _bus.invalidateCodeBlockCache();
                      return;
                    }
                  }
                };
                if (rec.addedNodes && rec.addedNodes.length) checkNodes(rec.addedNodes);
                if (rec.removedNodes && rec.removedNodes.length) checkNodes(rec.removedNodes);
              }
            } else if (
              !overlayInv &&
              tgEl &&
              (tgEl === document.body ||
                tgEl === _rootEl ||
                tgEl.id === "root" ||
                (tgEl.hasAttribute &&
                  (tgEl.hasAttribute("data-radix-popper-content-wrapper") ||
                    tgEl.getAttribute("role") === "dialog" ||
                    tgEl.getAttribute("role") === "menu" ||
                    tgEl.getAttribute("role") === "listbox")))
            ) {
              _bus.invalidateOverlayCache();
              overlayInv = true;
            }
          }
        }
      }
      const sendHot = performance.now() < sendActiveUntil;
      if (sendHot) {
        for (let i = 0; i < records.length; i++) {
          const added = records[i].addedNodes;
          if (!added || !added.length) continue;
          let foundBubble = false;
          for (let k = 0; k < added.length; k++) {
            const n = added[k];
            if (
              n &&
              n.nodeType === 1 &&
              ((n.hasAttribute && n.hasAttribute("data-user-message-bubble")) ||
                (n.firstElementChild && n.querySelector && n.querySelector('[data-user-message-bubble="true"]')))
            ) {
              foundBubble = true;
              break;
            }
          }
          if (foundBubble) {
            queueSendMicro();
            break;
          }
        }
      }
      if (performance.now() < scrollQuietUntil) {
        let dirtyAfterScroll = false;
        for (let i = 0; i < records.length; i++) {
          const rec = records[i];
          const t = rec.target;
          if (!t) continue;
          if (rec.type === "attributes" && t === _rootEl) {
            if (rec.attributeName === "lang") {
              dLang = true;
              dirtyAfterScroll = true;
            } else if (rec.attributeName === "data-theme") {
              dStyle = true;
              dirtyAfterScroll = true;
            }
            continue;
          }
          const el = t.nodeType === 1 ? t : t.parentElement;
          if (!el) continue;
          const tag = el.tagName;
          if (tag === "HEAD" || tag === "STYLE" || tag === "LINK") {
            dStyle = true;
            dirtyAfterScroll = true;
            continue;
          }
          if ((rec.addedNodes && rec.addedNodes.length) || (rec.removedNodes && rec.removedNodes.length)) {
            const z = classifyZone(el);
            if (z === Z_TIMELINE || z === Z_PROSE) {
              dMsg = true;
              dStatus = true;
              dirtyAfterScroll = true;
            } else if (z === Z_SIDEBAR) {
              dShell = true;
              dirtyAfterScroll = true;
            }
          }
        }
        if (dirtyAfterScroll) scheduleFlush();
        return;
      }
      let any = false;
      const hasStatusNode = (n) =>
        Boolean(
          n &&
            n.nodeType === 1 &&
            ((n.getAttribute &&
              (n.getAttribute("role") === "status" ||
                n.hasAttribute("data-shimmer-visibility-root") ||
                n.hasAttribute("data-response-starting"))) ||
              (n.classList && n.classList.contains("cd-dot-ind")) ||
              (n.firstElementChild &&
                n.querySelector &&
                n.querySelector('[data-shimmer-visibility-root], [data-response-starting], [role="status"], .cd-dot-ind')))
        );
      for (let i = 0; i < records.length; i++) {
        const rec = records[i];
        const t = rec.target;
        if (!t) continue;
        if (rec.type === "attributes" && t === _rootEl) {
          if (rec.attributeName === "lang") {
            dLang = true;
            any = true;
          } else if (rec.attributeName === "data-theme") {
            dStyle = true;
            any = true;
          }
          continue;
        }
        const el = t.nodeType === 1 ? t : t.parentElement;
        if (!el) continue;
        if (el.tagName === "HEAD" || el.tagName === "STYLE" || el.tagName === "LINK") {
          dStyle = true;
          any = true;
          continue;
        }
        if (rec.type === "attributes") {
          const an = rec.attributeName;
          if (an === "aria-hidden" || an === "inert" || an === "hidden") continue;
          if (an === "data-state" || an === "data-open") {
            if (
              el.hasAttribute("data-radix-menu-content") ||
              el.hasAttribute("data-radix-popover-content") ||
              el.getAttribute("role") === "dialog"
            ) {
              dPop = true;
              queuePopMicro();
            }
            continue;
          }
          if (an === "aria-expanded" && el.hasAttribute("data-turn-disclosure-button")) {
            if (typeof _bus.syncExpRailBtn === "function") _bus.syncExpRailBtn(el);
            continue;
          }
        }
        if (rec.addedNodes && rec.addedNodes.length) {
          for (let k = 0; k < rec.addedNodes.length; k++) {
            const n = rec.addedNodes[k];
            if (n.nodeType !== 1) continue;
            if (
              n.hasAttribute("data-radix-popper-content-wrapper") ||
              n.hasAttribute("data-radix-menu-content") ||
              n.hasAttribute("data-slot") ||
              n.hasAttribute("data-thread-user-message-navigation-tooltip-preview") ||
              n.hasAttribute("data-composer-request-card") ||
              (n.firstElementChild &&
                n.querySelector &&
                n.querySelector("[data-radix-menu-content], [data-thread-user-message-navigation-tooltip-preview], [data-composer-request-card]"))
            ) {
              dPop = true;
              queuePopMicro();
            }
          }
        }
        const z = classifyZone(el);
        if (z === Z_SKIP) continue;
        if (z === Z_TIMELINE) {
          if (rec.addedNodes && rec.addedNodes.length) {
            for (let k = 0; k < rec.addedNodes.length; k++) {
              const n = rec.addedNodes[k];
              if (n.nodeType !== 1) continue;
              if (n.tagName === "IMG" || (n.firstElementChild && n.getElementsByTagName("img").length > 0)) {
                pendingImgRoots.add(n);
                any = true;
              }
              if (
                hasStatusNode(n) ||
                (n.hasAttribute && n.hasAttribute("data-user-message-bubble")) ||
                (n.firstElementChild && n.querySelector && n.querySelector('[data-user-message-bubble="true"]'))
              ) {
                dMsg = true;
                dStatus = true;
                any = true;
              }
            }
          }
          if (rec.removedNodes && rec.removedNodes.length) {
            for (let k = 0; k < rec.removedNodes.length; k++) {
              if (hasStatusNode(rec.removedNodes[k])) {
                dStatus = true;
                any = true;
              }
            }
          }
          if (rec.type === "attributes" && rec.attributeName === "aria-expanded") {
            dMsg = true;
            any = true;
          }
          continue;
        }
        if (z === Z_PROSE) {
          if (rec.addedNodes && rec.addedNodes.length) {
            for (let k = 0; k < rec.addedNodes.length; k++) {
              const n = rec.addedNodes[k];
              if (n.nodeType === 1) {
                const tag = n.tagName;
                if (tag === "IMG" || (n.firstElementChild && n.getElementsByTagName("img").length > 0)) {
                  pendingImgRoots.add(n);
                  any = true;
                }
                if (hasStatusNode(n)) {
                  dStatus = true;
                  any = true;
                }
              }
            }
          }
          if (rec.removedNodes && rec.removedNodes.length) {
            for (let k = 0; k < rec.removedNodes.length; k++) {
              if (hasStatusNode(rec.removedNodes[k])) {
                dStatus = true;
                any = true;
              }
            }
          }
          continue;
        }
        if (z === Z_SIDEBAR) {
          dShell = true;
          any = true;
          continue;
        }
        if (z === Z_COMPOSER) {
          dComp = true;
          if (
            (rec.type === "attributes" &&
              (rec.attributeName === "data-composer-expanded" ||
                rec.attributeName === "data-visible-attachments" ||
                rec.attributeName === "data-dictation-view")) ||
            (rec.addedNodes &&
              rec.addedNodes.length &&
              [...rec.addedNodes].some(
                (n) =>
                  n.nodeType === 1 &&
                  ((n.getAttribute && n.getAttribute("data-composer-navigation-target") === "permissions") ||
                    (n.firstElementChild && n.querySelector && n.querySelector('[data-composer-navigation-target="permissions"]')))
              ))
          ) {
            dCompUrgent = true;
          }
          any = true;
          continue;
        }
        if (rec.addedNodes && rec.addedNodes.length) {
          for (let k = 0; k < rec.addedNodes.length; k++) {
            const n = rec.addedNodes[k];
            if (n.nodeType !== 1) continue;
            if (n.hasAttribute("data-composer-body") || (n.firstElementChild && n.querySelector && n.querySelector("[data-composer-body]"))) {
              dCompUrgent = true;
              any = true;
            }
            if (n.tagName === "IMG" || (n.firstElementChild && n.getElementsByTagName("img").length > 0)) {
              pendingImgRoots.add(n);
            }
          }
        }
        dShell = true;
        dComp = true;
        dMsg = true;
        dStatus = true;
        dDiv = true;
        dRail = true;
        dPop = true;
        any = true;
      }
      if (any) scheduleFlush();
    });

    if (_rootEl) {
      rootObserver.observe(_rootEl, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: [
          "data-app-shell-active-page",
          "data-app-shell-sidebar-open",
          "data-app-shell-trailing-sidebar-visible",
          "data-app-shell-workspace-layout",
          "data-app-shell-docking-peek",
          "data-app-action-sidebar-thread-active",
          "data-open",
          "data-state",
          "data-theme",
          "lang",
          "data-composer-expanded",
          "data-composer-layout",
          "data-visible-attachments",
          "data-dictation-view",
          "data-dictation-restoring",
          "aria-expanded",
          "aria-current",
          "hidden",
          "aria-hidden",
          "inert"
        ]
      });
    }

    let navT1 = 0;
    let navT2 = 0;
    let navT3 = 0;
    const onNavClick = (ev) => {
      const t = ev.target;
      if (!t || !t.closest) return;
      if (
        !t.closest(
          ".app-shell-left-panel a, .app-shell-left-panel button, [data-app-action-sidebar-thread-row], [data-thread-summary-panel-toggle], [data-app-shell-titlebar] button, [data-settings-panel-slug], [data-composer-expansion-control] button, [data-app-shell-sidebar-trigger]"
        )
      ) {
        return;
      }
      if (navT1) window.clearTimeout(navT1);
      if (navT2) window.clearTimeout(navT2);
      if (navT3) window.clearTimeout(navT3);
      _bus.markNavQuiet(450);
      const isSidebarThreadRow = Boolean(t.closest("[data-app-action-sidebar-thread-row], [data-sidebar-archive-chatgpt-id]"));
      scrollQuietUntil = isSidebarThreadRow ? performance.now() + 280 : 0;
      const ensureComposerPill = () => {
        const pane = _bus.getActiveMainPane() || _bus.getActivePage();
        const body = pane && pane.querySelector ? pane.querySelector("[data-composer-body]") : null;
        if (!body || !body.hasAttribute("data-cd-comp-mode")) {
          if (document.hidden) {
            if (typeof _bus.composerKick === "function") _bus.composerKick();
          } else {
            dComp = true;
            dShell = true;
            scheduleFlush();
          }
        }
      };
      if (isSidebarThreadRow) {
        navT2 = window.setTimeout(() => {
          navT2 = 0;
          ensureComposerPill();
        }, 220);
        return;
      }
      const kickAll = () => {
        if (document.hidden) {
          if (typeof _bus.shellKick === "function") _bus.shellKick();
          if (typeof _bus.composerKick === "function") _bus.composerKick();
          if (typeof _bus.popoverKick === "function") _bus.popoverKick();
          return;
        }
        dShell = dComp = dMsg = dStatus = dDiv = dRail = dPop = true;
        scheduleFlush();
      };
      navT1 = window.setTimeout(() => {
        navT1 = 0;
        kickAll();
      }, 150);
      navT2 = window.setTimeout(() => {
        navT2 = 0;
        ensureComposerPill();
      }, 450);
    };
    const onVisWake = () => {
      if (document.hidden || _bus.gen !== window.__cdxPatchGen) return;
      dStyle = dShell = dComp = dMsg = dStatus = dDiv = dRail = dPop = true;
      scheduleFlush();
    };
    const onWinFocusWake = () => {
      if (document.hidden || _bus.gen !== window.__cdxPatchGen) return;
      dShell = dComp = true;
      scheduleFlush();
    };
    _bus.visHandlers.push(onVisWake);
    window.addEventListener("focus", onWinFocusWake, { passive: true });
    document.addEventListener("click", onNavClick, true);
    document.addEventListener("pointerdown", onClearScrollOnInteract, { capture: true, passive: true });
    document.addEventListener("keydown", onClearScrollOnInteract, { capture: true, passive: true });
    document.addEventListener("focusin", onCompFocusIn, { capture: true, passive: true });
    document.addEventListener("focusout", onCompFocusOut, { capture: true, passive: true });
    document.addEventListener("scroll", onAnyScroll, { capture: true, passive: true });
    document.addEventListener("wheel", onAnyWheel, { capture: true, passive: true });
    document.addEventListener("keydown", onTypingActivity, { capture: true, passive: true });
    document.addEventListener("beforeinput", onTypingActivity, { capture: true, passive: true });
    document.addEventListener("input", onTypingActivity, { capture: true, passive: true });
    document.addEventListener("compositionstart", onTypingActivity, { capture: true, passive: true });
    document.addEventListener("compositionupdate", onTypingActivity, { capture: true, passive: true });
    document.addEventListener("paste", onTypingPaste, { capture: true, passive: true });

    const slowTimer = window.setInterval(() => {
      if (document.hidden || _bus.gen !== window.__cdxPatchGen) return;
      if (_rootEl.getAttribute("data-cd-win-unfocused") === "1" || activeScrollHost) return;
      const now = performance.now();
      if (now < scrollQuietUntil || now < typingQuietUntil) return;
      for (let i = 0; i < _bus.slowTicks.length; i++) {
        try {
          _bus.slowTicks[i]();
        } catch {}
      }
    }, 4000);

    let cleaned = false;
    window.__cdxSelfClean = () => {
      if (cleaned) return;
      cleaned = true;
      prevTarget = null;
      prevZone = 0;
      lastScrollEl = null;
      lastScrollHost = null;
      activeCompEl = null;
      clearScrollingFlag();
      window.removeEventListener("focus", onWinFocusWake);
      document.removeEventListener("click", onNavClick, true);
      document.removeEventListener("pointerdown", onClearScrollOnInteract, true);
      document.removeEventListener("keydown", onClearScrollOnInteract, true);
      document.removeEventListener("focusin", onCompFocusIn, true);
      document.removeEventListener("focusout", onCompFocusOut, true);
      document.removeEventListener("scroll", onAnyScroll, true);
      document.removeEventListener("wheel", onAnyWheel, true);
      document.removeEventListener("keydown", onTypingActivity, true);
      document.removeEventListener("beforeinput", onTypingActivity, true);
      document.removeEventListener("input", onTypingActivity, true);
      document.removeEventListener("compositionstart", onTypingActivity, true);
      document.removeEventListener("compositionupdate", onTypingActivity, true);
      document.removeEventListener("paste", onTypingPaste, true);
      if (navT1) {
        window.clearTimeout(navT1);
        navT1 = 0;
      }
      if (navT2) {
        window.clearTimeout(navT2);
        navT2 = 0;
      }
      if (navT3) {
        window.clearTimeout(navT3);
        navT3 = 0;
      }
      if (scrollDeferTimer) {
        window.clearTimeout(scrollDeferTimer);
        scrollDeferTimer = 0;
      }
      if (hiddenStyleTimer) {
        window.clearTimeout(hiddenStyleTimer);
        hiddenStyleTimer = 0;
      }
      if (styleFlushTimer) {
        window.clearTimeout(styleFlushTimer);
        styleFlushTimer = 0;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      pendingImgRoots.clear();
      try {
        rootObserver.disconnect();
      } catch {}
      try {
        window.clearInterval(slowTimer);
      } catch {}
      while (_bus.cleanups.length) {
        const fn = _bus.cleanups.pop();
        try {
          fn();
        } catch {}
      }
      document.querySelectorAll('[data-cdx-ui="1"]').forEach((el) => el.remove());
      try {
        delete window.__cdxSelfClean;
      } catch {
        window.__cdxSelfClean = null;
      }
    };

    if (typeof ctx !== "undefined" && ctx && typeof ctx.onCleanup === "function") {
      ctx.onCleanup(() => {
        if (typeof window.__cdxSelfClean === "function") window.__cdxSelfClean();
      });
    }
  })();
})();

   modelPassPanel(host,ctx);
   if(!style.sheet || !document.querySelector('#modelpass-tools'))throw Error('Mount failed');
   window[slot]={dispose,report(){
     return {host,version:'0.2.0',panel:!!document.getElementById('modelpass-tools'),css:!!style.sheet,active:!disposed,
     perf:!!window.__cdSelOpt,frames:window.__cdDots?.sheetCount??window.__cdDots?.sheets?.()??0,
     core:typeof window.__cdxSelfClean==='function'};
   }};
   return 'modelpass-ok';
 }catch(error){dispose();throw error}
})()
