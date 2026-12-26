window.__ModuleLoader__.load({
  id: '@local/dsh-frost-protocol',
  factory(require) {
    const SOURCE = 'dsh-frost-protocol';
    const React = require('react');

    // One row: [token, light value, dark value]. Every token carries both modes
    // so switching appearance never leaves half of the skin behind.
    const TOKENS = Object.fromEntries([
      // Surfaces in both color schemes. The translucent base lets the frosted
      // canvas show through; a wallpaper still stays visible behind it.
      ['--dsw-alias-bg-base', 'rgba(244, 250, 255, 0.80)', 'rgba(4, 12, 22, 0.84)'],
      ['--dsw-alias-bg-layer-1', 'rgba(255, 255, 255, 0.62)', 'rgba(9, 20, 34, 0.80)'],
      ['--dsw-alias-bg-layer-2', 'rgba(251, 254, 255, 0.78)', 'rgba(13, 28, 46, 0.86)'],
      ['--dsw-alias-bg-layer-3', 'rgba(230, 244, 255, 0.92)', 'rgba(17, 38, 62, 0.92)'],
      ['--dsw-alias-bg-overlay', 'rgba(246, 252, 255, 0.97)', 'rgba(6, 17, 30, 0.97)'],
      ['--dsw-alias-bg-document-preview', '#EAF5FF', '#07131F'],
      ['--dsw-alias-bg-module-platform', '#EAF5FF', '#071522'],
      ['--dsw-alias-bg-multi-select', '#E4F2FF', '#0B2034'],
      ['--dsw-alias-bg-skeleton', 'rgba(20, 88, 160, 0.09)', 'rgba(120, 185, 255, 0.10)'],

      // Blue hairline borders and the electric hairline focus state.
      ['--dsw-alias-border-l1', 'rgba(9, 45, 86, 0.10)', 'rgba(128, 196, 255, 0.12)'],
      ['--dsw-alias-border-l2', 'rgba(9, 45, 86, 0.16)', 'rgba(128, 196, 255, 0.18)'],
      ['--dsw-alias-border-l3', 'rgba(9, 45, 86, 0.22)', 'rgba(128, 196, 255, 0.26)'],
      ['--dsw-alias-border-l4', 'rgba(9, 45, 86, 0.28)', 'rgba(128, 196, 255, 0.36)'],
      ['--dsw-alias-border-selected', '#1C8DFF', '#63CFFF'],

      // Brand: saturated cobalt by day, ice blue by night.
      ['--dsw-alias-brand-primary', '#075CD9', '#63CFFF'],
      ['--dsw-alias-brand-primary-new-colorprimary-new-color', '#1C8DFF', '#43B7FF'],
      ['--dsw-alias-brand-text', '#0B3D91', '#86D9FF'],
      ['--dsw-alias-button-primary-fill', '#075CD9', '#63CFFF'],
      ['--dsw-alias-button-primary-hover', '#0649B4', '#8ADFFF'],
      ['--dsw-alias-button-primary-dimmed', '#C7DCF4', '#15384E'],
      ['--dsw-alias-button-info-fill', '#0A7EF0', '#1B86E8'],
      ['--dsw-alias-button-info-hover', '#2498FF', '#36A0FF'],
      ['--dsw-alias-button-elevated-fill', '#FFFFFF', '#0F2A42'],
      ['--dsw-alias-button-floating-fill', 'rgba(255, 255, 255, 0.92)', '#0E253C'],
      ['--dsw-alias-button-floating-hover', '#EAF5FF', '#173B5A'],
      ['--dsw-alias-button-ghost-active-fill', '#DDEDFF', '#12314B'],
      ['--dsw-alias-button-ghost-active-hover', '#CFE6FF', '#173F5E'],
      ['--dsw-alias-button-ghost-active-border', '#1C8DFF', '#63CFFF'],
      ['--dsw-alias-switch-thumb', '#FFFFFF', '#061524'],
      ['--dsw-alias-state-business-primary', '#0A6AE8', '#63CFFF'],
      ['--dsw-alias-link', '#075FD9', '#7CCCFF'],

      // Interactive washes.
      ['--dsw-alias-interactive-bg-hover', 'rgba(8, 86, 183, 0.07)', 'rgba(88, 170, 255, 0.10)'],
      ['--dsw-alias-interactive-bg-active', 'rgba(8, 86, 183, 0.13)', 'rgba(88, 170, 255, 0.17)'],
      ['--dsw-alias-interactive-bg-hover-accent', 'rgba(10, 126, 240, 0.16)', 'rgba(95, 215, 255, 0.20)'],
      ['--dsw-alias-interactive-bg-hover-solid', '#E3F1FF', '#14314B'],

      // Text stays high-contrast in each mode.
      ['--dsw-alias-label-primary', '#091826', '#E9F4FF'],
      ['--dsw-alias-label-primary-bluish', '#0C2E4F', '#CCE6FF'],
      ['--dsw-alias-label-primary-dimmed', '#06131F', '#F4FAFF'],
      ['--dsw-alias-label-secondary', '#395871', '#A5C2DA'],
      ['--dsw-alias-label-tertiary', '#52708A', '#7F9EB8'],
      ['--dsw-alias-label-caption', '#647F96', '#6F8CA5'],
      ['--dsw-alias-label-dimmed', '#AFC8DD', '#28445B'],
      ['--dsw-alias-label-document-preview', '#0A1A2B', '#B9D8F0'],
      ['--dsw-alias-menu-icon', '#2A527A', '#B9D8F0'],

      // Status accents.
      ['--dsw-alias-state-error-primary', '#C51F43', '#FF6B8B'],
      ['--dsw-alias-state-success-primary', '#067756', '#3EDDB0'],
      ['--dsw-alias-state-warn-primary', '#965400', '#F7C15E'],
      ['--dsw-alias-state-idle-primary', '#8CAFCB', '#4B6C88'],
      ['--dsw-alias-toast-bg', '#0B2238', '#0D2438'],
      ['--dsw-alias-tooltip-bg', '#0B2238', '#0D2438'],

      // Deep-sea glass surfaces.
      ['--dsw-specific-bubble', '#DCEBFF', '#0F2B42'],
      ['--dsw-specific-bubble-highlight', '#B3D7FF', '#1C4E72'],
      ['--dsw-specific-input-major', '#F4FAFF', '#0A1C2D'],
      ['--dsw-menu-surface-fill', 'rgba(247, 252, 255, 0.92)', 'rgba(8, 21, 36, 0.92)'],
      ['--dsw-specific-menu', 'rgba(247, 252, 255, 0.92)', 'rgba(8, 21, 36, 0.92)'],
      ['--dsw-alias-menu-group-header-fill', 'rgba(233, 245, 255, 0.90)', 'rgba(9, 24, 40, 0.94)'],
      ['--dsw-specific-selector', '#E4F1FF', '#10263B'],
      ['--dsw-specific-sidebar-fill', 'rgba(236, 247, 255, 0.72)', 'rgba(4, 13, 24, 0.66)'],
      ['--dsw-specific-sidebar-nav-item-active-accent', '#CDEAFF', 'rgba(86, 190, 255, 0.16)'],
      ['--dsw-specific-sidebar-nav-item-active', 'rgba(204, 229, 255, 0.55)', 'rgba(30, 74, 110, 0.55)'],
      ['--dsw-specific-tip', '#D7F0FF', '#0C2236'],
      ['--dsw-alias-scrollbar-bg-l1', '#BCD9F0', 'rgba(125, 190, 255, 0.20)'],
      ['--dsw-alias-scrollbar-bg-l2', '#BCD9F0', 'rgba(125, 190, 255, 0.16)'],
      ['--dsw-alias-scrollbar-hover-l1', '#4DA9FF', 'rgba(125, 210, 255, 0.55)'],
      ['--dsw-alias-scrollbar-hover-l2', '#3F9CFF', 'rgba(125, 210, 255, 0.45)'],

      // Markdown surfaces.
      ['--dsw-alias-markdown-citation', '#D4E9FF', '#12324E'],
      ['--dsw-alias-markdown-code-block-banner', '#E4F1FF', '#0A1A2B'],
      ['--dsw-alias-markdown-code-block', '#EAF4FF', '#081624'],
      ['--dsw-alias-markdown-code-segment-selected', '#DAECFF', '#143450'],
      ['--dsw-alias-markdown-code-segment-unselected', '#E5F1FF', '#0A1C2F'],
      ['--dsw-alias-markdown-inline-code', '#E3F0FF', '#122B42'],
      ['--dsw-alias-markdown-placeholder', '#D7E8F8', '#0B1E32'],
      ['--dsw-alias-markdown-tag', '#D6E9FF', '#10314C'],
    ].map(([name, light, dark]) => [name, { light, dark }]));

    const CSS = `
    /* Frost Protocol: only active while the plugin owns the page. */
    html[data-frost-protocol] {
      min-height: 100%;
      background-color: #edf6ff;
      background-image:
        radial-gradient(ellipse 75% 60% at 8% -4%, rgba(120, 200, 255, 0.48), transparent 62%),
        radial-gradient(ellipse 55% 55% at 96% 4%, rgba(63, 161, 255, 0.26), transparent 60%),
        radial-gradient(ellipse 70% 70% at 55% 110%, rgba(109, 180, 255, 0.28), transparent 64%),
        repeating-linear-gradient(0deg, rgba(11, 80, 150, 0.035) 0 1px, transparent 1px 64px),
        repeating-linear-gradient(90deg, rgba(11, 80, 150, 0.035) 0 1px, transparent 1px 64px),
        linear-gradient(150deg, #f8fcff 0%, #e8f4ff 50%, #d7ecff 100%);
      background-attachment: fixed;
    }

    html[data-frost-protocol]:has(body[data-ds-dark-theme]) {
      background-color: #030912;
      background-image:
        radial-gradient(ellipse 70% 60% at 8% -6%, rgba(24, 130, 255, 0.30), transparent 61%),
        radial-gradient(ellipse 50% 50% at 95% 6%, rgba(38, 205, 255, 0.20), transparent 58%),
        radial-gradient(ellipse 70% 70% at 55% 112%, rgba(20, 100, 200, 0.25), transparent 62%),
        repeating-linear-gradient(0deg, rgba(96, 189, 255, 0.035) 0 1px, transparent 1px 64px),
        repeating-linear-gradient(90deg, rgba(96, 189, 255, 0.035) 0 1px, transparent 1px 64px),
        linear-gradient(155deg, #050d17 0%, #061320 44%, #0a1d30 100%);
    }

    /* With the wallpaper plugin active, let its picture be the backdrop and keep
       only our translucent surfaces, hairlines and glow. This rule comes last so
       it covers both color schemes. */
    html[data-frost-protocol]:has(body[data-dshw-palette]) {
      background-color: transparent;
      background-image: none;
    }

    /* User message: a frosted blue bubble with a single electric hairline. */
    body[data-frost-protocol] [data-message-bubble] {
      border-radius: 18px 18px 8px 18px;
      background-image:
        linear-gradient(90deg, #1C8DFF 0%, rgba(28, 141, 255, 0) 52%),
        linear-gradient(140deg, rgba(255, 255, 255, 0.95) 0%, rgba(227, 243, 255, 0.96) 56%, rgba(198, 229, 255, 0.98) 100%);
      background-size: 100% 2px, 100% 100%;
      background-position: left top, left top;
      background-repeat: no-repeat, no-repeat;
      box-shadow:
        inset 0 0 0 1px rgba(12, 100, 205, 0.20),
        0 12px 28px -18px rgba(0, 73, 165, 0.50);
    }

    body[data-frost-protocol][data-ds-dark-theme] [data-message-bubble] {
      background-image:
        linear-gradient(90deg, #5FD6FF 0%, rgba(95, 214, 255, 0) 55%),
        linear-gradient(140deg, rgba(13, 43, 69, 0.98) 0%, rgba(9, 31, 52, 0.98) 55%, rgba(8, 38, 62, 0.98) 100%);
      background-size: 100% 2px, 100% 100%;
      background-position: left top, left top;
      background-repeat: no-repeat, no-repeat;
      box-shadow:
        inset 0 0 0 1px rgba(107, 203, 255, 0.32),
        0 12px 32px -16px rgba(0, 140, 255, 0.55),
        0 0 30px -16px rgba(55, 185, 255, 0.70);
    }

    /* Composer: glass plate, blue hairline, and a focus bloom. */
    body[data-frost-protocol] [data-composer-card] {
      position: relative;
      border: 1px solid rgba(10, 104, 215, 0.24);
      background-image:
        linear-gradient(90deg, rgba(56, 161, 255, 0), rgba(56, 161, 255, 0.9) 22%, rgba(133, 224, 255, 0.95) 50%, rgba(56, 161, 255, 0.9) 78%, rgba(56, 161, 255, 0)),
        linear-gradient(150deg, rgba(255, 255, 255, 0.95) 0%, rgba(239, 248, 255, 0.95) 55%, rgba(222, 242, 255, 0.96) 100%);
      background-size: calc(100% - 44px) 1px, 100% 100%;
      background-position: 22px 0, 0 0;
      background-repeat: no-repeat, no-repeat;
      box-shadow:
        0 22px 54px -28px rgba(4, 64, 137, 0.55),
        0 0 46px -22px rgba(28, 148, 255, 0.55);
      transition: border-color 180ms ease, box-shadow 180ms ease;
    }

    body[data-frost-protocol] [data-composer-card]:focus-within {
      border-color: rgba(11, 111, 235, 0.55);
      box-shadow:
        0 22px 54px -28px rgba(4, 64, 137, 0.55),
        0 0 0 3px rgba(59, 155, 255, 0.13),
        0 0 64px -18px rgba(28, 148, 255, 0.65);
    }

    body[data-frost-protocol][data-ds-dark-theme] [data-composer-card] {
      border-color: rgba(95, 194, 255, 0.30);
      background-image:
        linear-gradient(90deg, rgba(95, 214, 255, 0), rgba(95, 214, 255, 0.9) 22%, rgba(185, 240, 255, 0.95) 50%, rgba(95, 214, 255, 0.9) 78%, rgba(95, 214, 255, 0)),
        linear-gradient(150deg, rgba(12, 36, 58, 0.97) 0%, rgba(8, 26, 44, 0.97) 58%, rgba(9, 35, 58, 0.97) 100%);
      box-shadow:
        0 24px 60px -32px rgba(0, 0, 0, 0.85),
        0 0 48px -24px rgba(30, 168, 255, 0.55);
    }

    body[data-frost-protocol][data-ds-dark-theme] [data-composer-card]:focus-within {
      border-color: rgba(114, 212, 255, 0.64);
      box-shadow:
        0 24px 60px -32px rgba(0, 0, 0, 0.85),
        0 0 0 3px rgba(58, 175, 255, 0.15),
        0 0 68px -16px rgba(43, 182, 255, 0.70);
    }

    body[data-frost-protocol] ::selection {
      background: rgba(28, 141, 255, 0.25);
    }

    body[data-frost-protocol][data-ds-dark-theme] ::selection {
      background: rgba(99, 207, 255, 0.30);
    }
    `;

    // The wallpaper plugin owns the backdrop and the colour tokens it writes.
    // Frost gives those tokens back in every state so switching wallpaper
    // palettes works without a colour tug-of-war. Everything else stays ours.
    const WALLPAPER_SURFACE_KEYS = [
      '--dsw-alias-bg-base',
      '--dsw-alias-bg-layer-1',
      '--dsw-alias-bg-layer-2',
      '--dsw-specific-sidebar-fill',
    ];
    const WALLPAPER_PALETTE_KEYS = [
      '--dsw-alias-brand-primary',
      '--dsw-alias-brand-primary-new-colorprimary-new-color',
      '--dsw-alias-brand-text',
      '--dsw-alias-button-primary-fill',
      '--dsw-alias-button-primary-hover',
      '--dsw-alias-button-primary-dimmed',
      '--dsw-alias-button-info-fill',
      '--dsw-alias-button-info-hover',
      '--dsw-alias-state-business-primary',
      '--dsw-alias-link',
      '--dsw-alias-interactive-bg-hover',
      '--dsw-alias-interactive-bg-active',
      '--dsw-alias-interactive-bg-hover-accent',
      '--dsw-alias-bg-document-preview',
      '--dsw-alias-label-document-preview',
      '--dsw-alias-bg-module-platform',
      '--dsw-alias-bg-multi-select',
      '--dsw-alias-bg-overlay',
      '--dsw-alias-bg-skeleton',
      '--dsw-specific-bubble',
      '--dsw-specific-bubble-highlight',
      '--dsw-specific-input-major',
      '--dsw-specific-menu',
      '--dsw-specific-selector',
      '--dsw-specific-sidebar-nav-item-active-accent',
      '--dsw-specific-tip',
      '--dsw-alias-menu-group-header-fill',
      '--dsw-alias-markdown-citation',
      '--dsw-alias-label-primary',
      '--dsw-alias-label-primary-bluish',
      '--dsw-alias-label-primary-dimmed',
      '--dsw-alias-label-secondary',
      '--dsw-alias-label-tertiary',
      '--dsw-alias-label-caption',
      '--dsw-alias-label-dimmed',
      '--dsw-alias-menu-icon',
      '--dsw-alias-border-l1',
      '--dsw-alias-border-l2',
      '--dsw-alias-border-l3',
      '--dsw-alias-border-l4',
      '--dsw-alias-scrollbar-bg-l1',
      '--dsw-alias-scrollbar-bg-l2',
      '--dsw-alias-scrollbar-hover-l1',
      '--dsw-alias-scrollbar-hover-l2',
      '--dsw-alias-state-idle-primary',
      '--dsw-alias-tooltip-bg',
      '--dsw-alias-toast-bg',
    ];

    const omitTokens = (blocked) => Object.fromEntries(
      Object.entries(TOKENS).filter(([name]) => !blocked.includes(name)),
    );
    const WITHOUT_SURFACES = omitTokens(WALLPAPER_SURFACE_KEYS);
    const WITHOUT_WALLPAPER = omitTokens([...WALLPAPER_SURFACE_KEYS, ...WALLPAPER_PALETTE_KEYS]);

    // No wallpaper, a classic (surface-only) wallpaper, or a painted palette.
    const desiredTokens = (palette) => {
      if (palette === null) return TOKENS;
      return palette === 'classic' ? WITHOUT_SURFACES : WITHOUT_WALLPAPER;
    };

    function mount(ctx) {
      const html = document.documentElement;
      const body = document.body;
      const style = document.createElement('style');
      style.dataset.dshTheme = SOURCE;
      style.textContent = CSS;
      document.head.appendChild(style);
      html.setAttribute('data-frost-protocol', '');
      body.setAttribute('data-frost-protocol', '');

      let disposeTokens;
      let syncing = false;

      const satisfies = (snapshot, wanted) => {
        const active = snapshot && snapshot.active;
        const tokens = active && active.tokens;
        const scheme = active && active.colorScheme;
        if (!tokens || (scheme !== 'light' && scheme !== 'dark')) return true;
        return Object.keys(wanted).every((name) => tokens[name] === wanted[name][scheme]);
      };

      const sync = (snapshot) => {
        if (syncing) return;
        const wanted = desiredTokens(body.getAttribute('data-dshw-palette'));
        if (satisfies(snapshot, wanted)) return;
        syncing = true;
        try {
          disposeTokens = ctx.theme.overrideTokens(SOURCE, wanted);
        } finally {
          syncing = false;
        }
      };

      disposeTokens = ctx.theme.overrideTokens(SOURCE, desiredTokens(body.getAttribute('data-dshw-palette')));

      // theme/change covers the wallpaper plugin restacking its own tokens.
      // The observer also catches a palette attribute change before any layer
      // follows it, so Frost can yield or reclaim its tokens either way.
      const disposeReconcile = ctx.on('theme/change', (snapshot) => {
        sync(snapshot);
      });
      const observer = new MutationObserver(() => sync(ctx.theme.getTheme()));
      observer.observe(body, { attributes: true, attributeFilter: ['data-dshw-palette'] });

      return () => {
        observer.disconnect();
        if (typeof disposeReconcile === 'function') disposeReconcile();
        if (typeof disposeTokens === 'function') disposeTokens();
        style.remove();
        html.removeAttribute('data-frost-protocol');
        body.removeAttribute('data-frost-protocol');
      };
    }

    // ───────────────────────────────────────────────────────────────────────
    // 深夜自习 · Night study
    //
    // A local-only focus companion: dims the whole interface, keeps a quiet
    // countdown above the composer and never makes a network request. State,
    // the running deadline and the duration survive reloads via localStorage;
    // the timer is re-derived from that deadline, so a throttled background
    // tab cannot make it drift.
    // ───────────────────────────────────────────────────────────────────────
    const STUDY_NS = 'frost-protocol';
    const STUDY_KEY = 'dsh-frost-protocol.study.v1';
    const MINUTE = 60 * 1000;
    const STUDY_DURATIONS = [25, 45, 60, 90];

    const STUDY_STRINGS = {
      zh: {
        'study.toggle': '深夜自习',
        'study.toggle.idle': '待开始',
        'study.toggle.on': '自习中',
        'study.toggle.paused': '已暂停',
        'study.toggle.done': '到点',
        'study.toggle.aria': '深夜自习模式',
        'study.toggle.hint.on': '点击退出深夜自习模式，本轮不保留',
        'study.toggle.hint.off': '把世界调暗，开一轮专注自习',
        'study.title': '深夜自习',
        'study.phase.idle': '选好时长，再落座。',
        'study.phase.running': '只看眼前这一页。',
        'study.phase.paused': '暂停中。',
        'study.phase.done': '到点了，起来歇歇。',
        'study.duration.aria': '自习时长',
        'study.duration.locked': '自习进行中，时长已锁定',
        'study.duration.restart': '切换时长会重置本轮',
        'study.duration.running': '{n} 分钟 · 进行中',
        'study.minutes': '{n} 分钟',
        'study.time.aria': '剩余时间 {time}',
        'study.action.start': '开始',
        'study.action.resume': '继续',
        'study.action.pause': '暂停',
        'study.action.again': '再来一轮',
        'study.action.reset': '重置',
        'study.action.exit': '退出自习，清空本轮',
        'study.announce.idle': '已选 {n} 分钟，准备开始。',
        'study.announce.running': '自习进行中，本轮 {n} 分钟。',
        'study.announce.paused': '已暂停。',
        'study.announce.done': '时间到，本轮自习结束。站起来，喝口水，让眼睛离开屏幕。',
      },
      en: {
        'study.toggle': 'Night study',
        'study.toggle.idle': 'Ready',
        'study.toggle.on': 'Studying',
        'study.toggle.paused': 'Paused',
        'study.toggle.done': 'Time\'s up',
        'study.toggle.aria': 'Night study mode',
        'study.toggle.hint.on': 'End night study mode. This round will not be kept.',
        'study.toggle.hint.off': 'Dim the room and start a focused study round',
        'study.title': 'Night study',
        'study.phase.idle': 'Pick a length. Then begin.',
        'study.phase.running': 'One page at a time.',
        'study.phase.paused': 'Paused.',
        'study.phase.done': 'Time\'s up. Stand up.',
        'study.duration.aria': 'Study duration',
        'study.duration.locked': 'The timer is running; the length is locked',
        'study.duration.restart': 'Changing the length resets this round',
        'study.duration.running': '{n} min · in progress',
        'study.minutes': '{n} minutes',
        'study.time.aria': 'Time remaining {time}',
        'study.action.start': 'Begin',
        'study.action.resume': 'Resume',
        'study.action.pause': 'Pause',
        'study.action.again': 'Go again',
        'study.action.reset': 'Reset',
        'study.action.exit': 'Exit study mode and clear this round',
        'study.announce.idle': '{n} minutes selected. Ready when you are.',
        'study.announce.running': 'Study round in progress: {n} minutes.',
        'study.announce.paused': 'Paused.',
        'study.announce.done': 'Time is up. This study round is over. Stand up, drink some water, and let your eyes rest.',
      },
    };

    const fallbackT = (key, params) => {
      let text = STUDY_STRINGS.zh[key] ?? key;
      if (params) {
        text = text.replace(/\{(\w+)\}/g, (match, name) => (
          name in params ? String(params[name]) : match
        ));
      }
      return text;
    };

    const formatClock = (ms) => {
      const total = Math.max(0, Math.ceil(ms / 1000));
      const minutes = Math.floor(total / 60);
      const seconds = total % 60;
      return String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    };

    const studyPhase = (state) => {
      if (state.done) return 'done';
      if (state.running) return 'running';
      if (state.remaining < state.duration * MINUTE) return 'paused';
      return 'idle';
    };

    const studyDefaults = () => ({
      on: false,
      duration: 25,
      remaining: 25 * MINUTE,
      endsAt: 0,
      running: false,
      done: false,
    });

    function loadStudyState() {
      const fallback = studyDefaults();
      let saved;
      try {
        saved = JSON.parse(window.localStorage.getItem(STUDY_KEY) || 'null');
      } catch {
        saved = null;
      }
      if (!saved || typeof saved !== 'object') return fallback;
      const duration = STUDY_DURATIONS.includes(saved.duration) ? saved.duration : fallback.duration;
      if (saved.on !== true) return { ...fallback, duration };
      if (saved.running === true && Number.isFinite(saved.endsAt)) {
        const left = Math.min(duration * MINUTE, saved.endsAt - Date.now());
        if (left <= 0) {
          return { on: true, duration, remaining: 0, endsAt: 0, running: false, done: true };
        }
        return { on: true, duration, remaining: left, endsAt: saved.endsAt, running: true, done: false };
      }
      if (saved.done === true) {
        return { on: true, duration, remaining: 0, endsAt: 0, running: false, done: true };
      }
      const remaining = Number.isFinite(saved.remaining)
        ? Math.max(0, Math.min(duration * MINUTE, saved.remaining))
        : duration * MINUTE;
      return { on: true, duration, remaining, endsAt: 0, running: false, done: false };
    }

    function createStudyStore() {
      let state = loadStudyState();
      let timer = null;
      let audio = null;
      let lastSecond = null;
      let disposed = false;
      let needsChime = false;
      let doneAt = 0;
      const listeners = new Set();

      const emit = () => {
        for (const listener of [...listeners]) {
          try {
            listener();
          } catch (error) {
            console.error('[frost-protocol] study listener failed', error);
          }
        }
      };

      const save = () => {
        try {
          window.localStorage.setItem(STUDY_KEY, JSON.stringify({
            on: state.on,
            duration: state.duration,
            remaining: state.remaining,
            endsAt: state.endsAt,
            running: state.running,
            done: state.done,
          }));
        } catch {
          // Storage may be unavailable or full; the session still runs in memory.
        }
      };

      const update = (patch) => {
        state = { ...state, ...patch };
        save();
        emit();
      };

      const stopTicker = () => {
        if (timer !== null) {
          window.clearInterval(timer);
          timer = null;
        }
        lastSecond = null;
      };

      const ensureAudio = () => {
        try {
          if (disposed) return null;
          const AudioCtor = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtor) return null;
          if (!audio) audio = new AudioCtor();
          if (audio.state === 'suspended') {
            const resumed = audio.resume();
            if (resumed && typeof resumed.then === 'function') {
              resumed.then(() => {
                if (!disposed && state.done) prime();
              }).catch(() => {});
            }
          }
          return audio;
        } catch {
          // Silent completion is still a complete countdown.
          return null;
        }
      };

      const chime = () => {
        try {
          if (!audio || audio.state !== 'running') return false;
          const t0 = audio.currentTime + 0.02;
          [[659.25, 0], [880, 0.18]].forEach(([frequency, delay]) => {
            const osc = audio.createOscillator();
            const gain = audio.createGain();
            const startAt = t0 + delay;
            osc.type = 'sine';
            osc.frequency.value = frequency;
            gain.gain.setValueAtTime(0.0001, startAt);
            gain.gain.exponentialRampToValueAtTime(0.05, startAt + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.7);
            osc.connect(gain);
            gain.connect(audio.destination);
            osc.start(startAt);
            osc.stop(startAt + 0.75);
          });
          return true;
        } catch {
          // Ignore an audio device that disappears mid-round.
          return false;
        }
      };

      function finish() {
        stopTicker();
        doneAt = Date.now();
        needsChime = true;
        update({ running: false, remaining: 0, endsAt: 0, done: true });
        if (chime()) needsChime = false;
      }

      function prime() {
        if (disposed || !state.on) return;
        ensureAudio();
        if (state.done && needsChime && doneAt && Date.now() - doneAt < 2 * MINUTE) {
          if (chime()) needsChime = false;
        }
      }

      function tick() {
        if (!state.running) {
          stopTicker();
          return;
        }
        const left = Math.max(0, Math.min(state.duration * MINUTE, state.endsAt - Date.now()));
        if (left <= 0) {
          finish();
          return;
        }
        const second = Math.ceil(left / 1000);
        if (second === lastSecond) return;
        lastSecond = second;
        state = { ...state, remaining: left };
        emit();
      }

      const startTicker = () => {
        if (timer !== null) return;
        lastSecond = Math.ceil(state.remaining / 1000);
        timer = window.setInterval(tick, 250);
      };

      function start() {
        if (state.running || !state.on) return;
        needsChime = false;
        doneAt = 0;
        const remaining = state.done || state.remaining <= 0
          ? state.duration * MINUTE
          : state.remaining;
        ensureAudio();
        state = { ...state, running: true, done: false, remaining, endsAt: Date.now() + remaining };
        save();
        startTicker();
        emit();
      }

      function pause() {
        if (!state.running) return;
        const left = Math.max(0, Math.min(state.duration * MINUTE, state.endsAt - Date.now()));
        if (left <= 0) {
          finish();
          return;
        }
        stopTicker();
        update({ running: false, remaining: left, endsAt: 0 });
      }

      function reset() {
        if (!state.on) return;
        stopTicker();
        needsChime = false;
        doneAt = 0;
        update({ running: false, remaining: state.duration * MINUTE, endsAt: 0, done: false });
      }

      function select(minutes) {
        if (state.running || !STUDY_DURATIONS.includes(minutes)) return;
        stopTicker();
        needsChime = false;
        doneAt = 0;
        update({
          duration: minutes,
          remaining: minutes * MINUTE,
          endsAt: 0,
          running: false,
          done: false,
        });
      }

      function exit() {
        stopTicker();
        needsChime = false;
        doneAt = 0;
        update({
          on: false,
          running: false,
          done: false,
          remaining: state.duration * MINUTE,
          endsAt: 0,
        });
      }

      function toggle() {
        if (state.on) {
          exit();
          return;
        }
        stopTicker();
        needsChime = false;
        doneAt = 0;
        update({
          on: true,
          running: false,
          done: false,
          remaining: state.duration * MINUTE,
          endsAt: 0,
        });
      }

      if (state.running) startTicker();

      return {
        get: () => state,
        subscribe(listener) {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
        start,
        pause,
        reset,
        select,
        exit,
        toggle,
        prime,
        dispose() {
          disposed = true;
          needsChime = false;
          doneAt = 0;
          stopTicker();
          if (audio && typeof audio.close === 'function') {
            try {
              audio.close().catch(() => {});
            } catch {
              // Already closed.
            }
          }
          audio = null;
          listeners.clear();
        },
      };
    }

    const STUDY_CSS = `
    /* Frost Protocol · 深夜自习. Scoped to html/body[data-frost-study] and .fsp-*. */
    /* A fixed backdrop shades everything behind it. A transparent hole is
       clipped around the study bar and composer, so those two surfaces keep
       their real colours, icons and contrast while the rest of the room dims. */
    .fsp-shade {
      position: fixed;
      inset: 0;
      z-index: 2147483000;
      display: none;
      pointer-events: none;
      -webkit-backdrop-filter: brightness(0.78) saturate(0.85);
      backdrop-filter: brightness(0.78) saturate(0.85);
    }
    body[data-frost-study] > .fsp-shade { display: block; }
    body[data-frost-study][data-ds-dark-theme] > .fsp-shade {
      -webkit-backdrop-filter: brightness(0.72) saturate(0.88);
      backdrop-filter: brightness(0.72) saturate(0.88);
    }
    body[data-frost-study] [data-composer-card] {
      transition: border-color 180ms ease, box-shadow 180ms ease;
    }

    body[data-frost-protocol] {
      --fsp-fg: #0B243B;
      --fsp-muted: #486985;
      --fsp-accent: #0A6FDB;
      --fsp-accent-solid: #0A6FDB;
      --fsp-accent-hover: #075BB6;
      --fsp-on-accent: #F5FAFF;
      --fsp-accent-soft: rgba(10, 111, 219, 0.10);
      --fsp-border: rgba(10, 111, 219, 0.24);
      --fsp-border-soft: rgba(10, 111, 219, 0.12);
      --fsp-bar-bg: linear-gradient(140deg, rgba(250, 253, 255, 0.96) 0%, rgba(223, 239, 255, 0.95) 100%);
      --fsp-bar-shadow: 0 12px 30px -22px rgba(4, 50, 105, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.7);
      --fsp-soft-fill: rgba(10, 111, 219, 0.06);
    }
    body[data-frost-protocol][data-ds-dark-theme] {
      --fsp-fg: #E8F4FF;
      --fsp-muted: #8EADC6;
      --fsp-accent: #7ADFFF;
      --fsp-accent-solid: #6FD9FF;
      --fsp-accent-hover: #9BE7FF;
      --fsp-on-accent: #042031;
      --fsp-accent-soft: rgba(111, 217, 255, 0.12);
      --fsp-border: rgba(111, 217, 255, 0.26);
      --fsp-border-soft: rgba(111, 217, 255, 0.12);
      --fsp-bar-bg: linear-gradient(140deg, rgba(10, 28, 48, 0.91) 0%, rgba(4, 14, 27, 0.95) 100%);
      --fsp-bar-shadow: 0 18px 44px -26px rgba(0, 0, 0, 0.9), 0 0 40px -30px rgba(75, 190, 255, 0.55), inset 0 1px 0 rgba(165, 225, 255, 0.09);
      --fsp-soft-fill: rgba(255, 255, 255, 0.035);
    }

    .fsp-moon { flex: 0 0 auto; display: block; }

    .fsp-toggle {
      -webkit-appearance: none;
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      box-sizing: border-box;
      height: 28px;
      padding: 0 10px;
      border: 1px solid var(--fsp-border);
      border-radius: 999px;
      background: transparent;
      color: var(--fsp-muted);
      font-family: inherit;
      font-size: 12px;
      font-weight: 500;
      line-height: 1;
      white-space: nowrap;
      cursor: pointer;
      transition: color 160ms ease, background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
    }
    .fsp-toggle:hover {
      color: var(--fsp-fg);
      background: var(--fsp-accent-soft);
      border-color: var(--fsp-border);
    }
    .fsp-toggle.is-on {
      color: var(--fsp-accent-solid);
      background: var(--fsp-accent-soft);
      border-color: var(--fsp-border);
      box-shadow: 0 0 0 1px var(--fsp-border-soft), 0 0 20px -10px var(--fsp-accent);
    }

    .fsp-bar {
      position: relative;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px 12px;
      box-sizing: border-box;
      width: 100%;
      max-width: var(--dsh-composer-card-max-width, 52rem);
      margin: 0 auto 8px;
      padding: 9px 10px 9px 14px;
      border: 1px solid var(--fsp-border);
      border-radius: 16px;
      background: var(--fsp-bar-bg);
      color: var(--fsp-fg);
      box-shadow: var(--fsp-bar-shadow);
      font-family: inherit;
      font-size: 12px;
      line-height: 1.35;
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      animation: fsp-bar-in 180ms ease-out both;
    }
    @keyframes fsp-bar-in {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .fsp-head {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
      flex: 0 1 auto;
    }
    .fsp-heading {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--fsp-fg);
      font-size: 12.5px;
      font-weight: 600;
      letter-spacing: 0.03em;
      white-space: nowrap;
    }
    .fsp-heading .fsp-moon { color: var(--fsp-accent); }
    .fsp-sub {
      color: var(--fsp-muted);
      font-size: 12px;
      line-height: 1.4;
      overflow-wrap: anywhere;
    }
    .fsp-bar[data-fsp-phase="done"] .fsp-sub { color: var(--fsp-accent); }

    .fsp-presets {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 3px;
      border: 1px solid var(--fsp-border-soft);
      border-radius: 10px;
      background: var(--fsp-soft-fill);
    }
    .fsp-duration-fixed {
      display: inline-flex;
      align-items: center;
      box-sizing: border-box;
      height: 30px;
      padding: 0 12px;
      border: 1px solid var(--fsp-border-soft);
      border-radius: 10px;
      background: var(--fsp-soft-fill);
      color: var(--fsp-muted);
      font-size: 12px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      line-height: 1;
      white-space: nowrap;
    }
    .fsp-chip {
      -webkit-appearance: none;
      appearance: none;
      height: 26px;
      padding: 0 9px;
      border: 1px solid transparent;
      border-radius: 7px;
      background: transparent;
      color: var(--fsp-muted);
      font-family: inherit;
      font-size: 12px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      line-height: 1;
      white-space: nowrap;
      cursor: pointer;
      transition: color 150ms ease, background-color 150ms ease, border-color 150ms ease;
    }
    .fsp-chip:hover:not(:disabled) {
      color: var(--fsp-fg);
      background: var(--fsp-accent-soft);
    }
    .fsp-chip[aria-pressed="true"] {
      color: var(--fsp-on-accent);
      font-weight: 600;
      background: var(--fsp-accent-solid);
      border-color: var(--fsp-accent-solid);
      box-shadow: 0 2px 8px -4px var(--fsp-accent);
    }
    .fsp-chip[aria-pressed="true"]:hover:not(:disabled) {
      color: var(--fsp-on-accent);
      background: var(--fsp-accent-hover);
      border-color: var(--fsp-accent-hover);
    }
    .fsp-chip:disabled {
      opacity: 1;
      cursor: not-allowed;
    }

    .fsp-clock {
      margin-left: auto;
      color: var(--fsp-fg);
      font-size: 21px;
      font-weight: 600;
      line-height: 1;
      letter-spacing: 0.02em;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .fsp-bar[data-fsp-phase="running"] .fsp-clock,
    .fsp-bar[data-fsp-phase="done"] .fsp-clock {
      color: var(--fsp-accent);
    }
    .fsp-bar[data-fsp-phase="paused"] .fsp-clock { opacity: 0.66; }

    .fsp-actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex: 0 0 auto;
    }
    .fsp-btn {
      -webkit-appearance: none;
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      height: 30px;
      padding: 0 12px;
      border: 1px solid transparent;
      border-radius: 9px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      line-height: 1;
      white-space: nowrap;
      text-decoration: none;
      cursor: pointer;
      transition: background-color 150ms ease, color 150ms ease;
    }
    .fsp-primary {
      background: var(--fsp-accent-solid);
      color: var(--fsp-on-accent);
    }
    .fsp-primary:hover { background: var(--fsp-accent-hover); }
    .fsp-ghost {
      padding: 0 11px;
      background: transparent;
      color: var(--fsp-muted);
      border-color: var(--fsp-border-soft);
    }
    .fsp-ghost:hover {
      color: var(--fsp-fg);
      background: var(--fsp-accent-soft);
      border-color: var(--fsp-border);
    }
    .fsp-exit {
      -webkit-appearance: none;
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      padding: 0;
      border: 1px solid var(--fsp-border);
      border-radius: 9px;
      background: transparent;
      color: var(--fsp-fg);
      text-decoration: none;
      cursor: pointer;
      transition: color 150ms ease, background-color 150ms ease;
    }
    .fsp-exit:hover {
      color: var(--fsp-fg);
      background: var(--fsp-accent-soft);
    }

    .fsp-toggle:focus-visible,
    .fsp-chip:focus-visible,
    .fsp-btn:focus-visible,
    .fsp-exit:focus-visible {
      outline: 2px solid var(--fsp-accent);
      outline-offset: 2px;
    }
    .fsp-toggle,
    .fsp-chip,
    .fsp-exit,
    .fsp-btn {
      text-decoration: none;
    }

    .fsp-sr {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @media (prefers-reduced-motion: reduce) {
      .fsp-toggle,
      .fsp-chip,
      .fsp-btn,
      .fsp-exit { transition: none; }
      body[data-frost-study] [data-composer-card] { transition: none; }
      .fsp-bar { animation: none; }
    }
    `;

    function mountStudy(ctx, store) {
      const html = document.documentElement;
      const body = document.body;
      const style = document.createElement('style');
      style.dataset.dshTheme = SOURCE + '-study';
      style.textContent = STUDY_CSS;
      document.head.appendChild(style);
      const shade = document.createElement('div');
      shade.className = 'fsp-shade';
      shade.setAttribute('aria-hidden', 'true');
      body.appendChild(shade);

      let titleMarked = false;
      let frame = 0;
      let wasOn = false;
      let geometryTimer = 0;
      const watched = new Set();
      const resizeObserver = typeof window.ResizeObserver === 'function'
        ? new window.ResizeObserver(() => scheduleLayout())
        : null;
      const watch = (element) => {
        if (!resizeObserver || !element || watched.has(element)) return;
        watched.add(element);
        resizeObserver.observe(element);
      };
      function syncLayout() {
        frame = 0;
        if (!store.get().on) {
          shade.style.clipPath = '';
          return;
        }
        const bar = document.getElementById('frost-study-bar');
        const card = document.querySelector('[data-composer-card]');
        watch(bar);
        watch(card);
        const rects = [];
        for (const element of [bar, card]) {
          if (!element) continue;
          const rect = element.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) rects.push(rect);
        }
        const vw = Number(window.innerWidth) || 0;
        const vh = Number(window.innerHeight) || 0;
        if (!rects.length || vw <= 0 || vh <= 0) {
          shade.style.clipPath = '';
          return;
        }
        const left = Math.max(0, Math.floor(Math.min(...rects.map((rect) => rect.left)) - 10));
        const top = Math.max(0, Math.floor(Math.min(...rects.map((rect) => rect.top)) - 10));
        const right = Math.min(vw, Math.ceil(Math.max(...rects.map((rect) => rect.right)) + 10));
        const bottom = Math.min(vh, Math.ceil(Math.max(...rects.map((rect) => rect.bottom)) + 10));
        if (right <= left || bottom <= top) {
          shade.style.clipPath = '';
          return;
        }
        shade.style.clipPath = 'polygon(evenodd, '
          + '0px 0px, ' + vw + 'px 0px, ' + vw + 'px ' + vh + 'px, 0px ' + vh + 'px, 0px 0px, '
          + left + 'px ' + top + 'px, ' + right + 'px ' + top + 'px, '
          + right + 'px ' + bottom + 'px, ' + left + 'px ' + bottom + 'px, '
          + left + 'px ' + top + 'px)';
      }
      function scheduleLayout() {
        if (!store.get().on || frame) return;
        if (typeof window.requestAnimationFrame === 'function') {
          frame = window.requestAnimationFrame(syncLayout);
        } else {
          syncLayout();
        }
      }
      const syncTitle = () => {
        const done = store.get().done === true;
        if (done && !titleMarked) {
          titleMarked = true;
          document.title = '⏰ ' + document.title;
        } else if (!done && titleMarked) {
          titleMarked = false;
          if (document.title.startsWith('⏰ ')) document.title = document.title.slice(2);
        }
      };
      const sync = () => {
        const on = store.get().on === true;
        if (on) {
          if (!html.hasAttribute('data-frost-study')) html.setAttribute('data-frost-study', '');
          if (!body.hasAttribute('data-frost-study')) body.setAttribute('data-frost-study', '');
        } else {
          html.removeAttribute('data-frost-study');
          body.removeAttribute('data-frost-study');
        }
        if (on) {
          if (!wasOn) syncLayout();
          if (!geometryTimer) geometryTimer = window.setInterval(scheduleLayout, 500);
          scheduleLayout();
        } else {
          shade.style.clipPath = '';
          if (frame && typeof window.cancelAnimationFrame === 'function') window.cancelAnimationFrame(frame);
          frame = 0;
          if (geometryTimer) {
            window.clearInterval(geometryTimer);
            geometryTimer = 0;
          }
        }
        wasOn = on;
        syncTitle();
      };
      sync();
      const unsubscribe = store.subscribe(sync);
      const onGesture = () => store.prime();
      const onVisibility = () => {
        if (document.visibilityState === 'visible') store.prime();
      };
      window.addEventListener('pointerdown', onGesture, true);
      window.addEventListener('keydown', onGesture, true);
      window.addEventListener('resize', scheduleLayout);
      window.addEventListener('scroll', scheduleLayout, true);
      document.addEventListener('input', scheduleLayout, true);
      document.addEventListener('focusin', scheduleLayout, true);
      document.addEventListener('visibilitychange', onVisibility);

      return () => {
        unsubscribe();
        window.removeEventListener('pointerdown', onGesture, true);
        window.removeEventListener('keydown', onGesture, true);
        window.removeEventListener('resize', scheduleLayout);
        window.removeEventListener('scroll', scheduleLayout, true);
        document.removeEventListener('input', scheduleLayout, true);
        document.removeEventListener('focusin', scheduleLayout, true);
        document.removeEventListener('visibilitychange', onVisibility);
        if (frame && typeof window.cancelAnimationFrame === 'function') window.cancelAnimationFrame(frame);
        frame = 0;
        if (geometryTimer) window.clearInterval(geometryTimer);
        geometryTimer = 0;
        if (resizeObserver) resizeObserver.disconnect();
        watched.clear();
        store.dispose();
        style.remove();
        shade.remove();
        html.removeAttribute('data-frost-study');
        body.removeAttribute('data-frost-study');
        if (titleMarked) {
          titleMarked = false;
          if (document.title.startsWith('⏰ ')) document.title = document.title.slice(2);
        }
      };
    }

    function useStudy(store) {
      const [snapshot, setSnapshot] = React.useState(() => store.get());
      React.useEffect(() => store.subscribe(() => setSnapshot(store.get())), [store]);
      return snapshot;
    }

    function MoonIcon() {
      return React.createElement('svg', {
        className: 'fsp-moon',
        width: 14,
        height: 14,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
      }, React.createElement('path', { d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' }));
    }

    function CloseIcon() {
      return React.createElement('svg', {
        width: 14,
        height: 14,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
      }, React.createElement('path', { d: 'M6 6l12 12M18 6L6 18' }));
    }

    function makeStudyToggle(store) {
      return function FrostStudyToggle(props) {
        const t = props.t || fallbackT;
        const state = useStudy(store);
        const phase = studyPhase(state);
        let labelKey = 'study.toggle';
        if (state.on) {
          labelKey = phase === 'running'
            ? 'study.toggle.on'
            : phase === 'paused'
              ? 'study.toggle.paused'
              : phase === 'done'
                ? 'study.toggle.done'
                : 'study.toggle.idle';
        }
        const statusLabel = state.on ? t(labelKey) : '';
        const label = state.on ? t('study.toggle') + ' · ' + statusLabel : t('study.toggle');
        const aria = state.on
          ? t('study.toggle.aria') + ' · ' + statusLabel
          : t('study.toggle.aria');
        const title = t(state.on ? 'study.toggle.hint.on' : 'study.toggle.hint.off');
        return React.createElement('button', {
          type: 'button',
          id: 'frost-study-toggle',
          className: 'fsp-toggle' + (state.on ? ' is-on' : ''),
          'aria-pressed': state.on,
          'aria-controls': state.on ? 'frost-study-bar' : undefined,
          'aria-label': aria,
          title,
          onClick: () => {
            const opening = !state.on;
            store.toggle();
            if (opening) {
              window.setTimeout(() => {
                const target = document.querySelector('#frost-study-bar .fsp-chip[aria-pressed="true"]')
                  || document.getElementById('frost-study-primary');
                if (target && typeof target.focus === 'function') target.focus();
              }, 0);
            }
          },
        }, React.createElement(MoonIcon), React.createElement('span', null, label));
      };
    }

    function makeStudyBar(store) {
      return function FrostStudyBar(props) {
        const t = props.t || fallbackT;
        const state = useStudy(store);
        if (!state.on) return null;
        const phase = studyPhase(state);
        const time = formatClock(state.remaining);
        const primaryLabel = phase === 'running'
          ? t('study.action.pause')
          : phase === 'paused'
            ? t('study.action.resume')
            : phase === 'done'
              ? t('study.action.again')
              : t('study.action.start');
        const onPrimary = () => {
          if (phase === 'running') store.pause();
          else store.start();
        };
        const showReset = phase !== 'idle';
        const exitToToggle = () => {
          store.exit();
          window.setTimeout(() => {
            const toggle = document.getElementById('frost-study-toggle');
            if (toggle && typeof toggle.focus === 'function') toggle.focus();
          }, 0);
        };
        const durationControl = state.running
          ? React.createElement('div', {
            className: 'fsp-duration-fixed',
            title: t('study.duration.locked'),
          }, t('study.duration.running', { n: state.duration }))
          : React.createElement('div', {
            className: 'fsp-presets',
            role: 'group',
            'aria-label': t('study.duration.aria'),
          }, ...STUDY_DURATIONS.map((minutes) => React.createElement('button', {
            key: minutes,
            id: 'frost-study-duration-' + minutes,
            type: 'button',
            className: 'fsp-chip',
            'aria-pressed': state.duration === minutes,
            'aria-label': t('study.minutes', { n: minutes }),
            title: phase === 'paused' ? t('study.duration.restart') : undefined,
            onClick: () => store.select(minutes),
          }, minutes + '′')));
        const announce = t('study.announce.' + phase, { n: state.duration });

        return React.createElement('div', {
          id: 'frost-study-bar',
          className: 'fsp-bar',
          role: 'group',
          'aria-label': t('study.title'),
          'data-fsp-phase': phase,
          onKeyDown: (event) => {
            if (event.key === 'Escape' && (phase === 'idle' || phase === 'done')) {
              event.preventDefault();
              event.stopPropagation();
              exitToToggle();
            }
          },
        },
          React.createElement('div', { className: 'fsp-head' },
            React.createElement('div', { className: 'fsp-heading' },
              React.createElement(MoonIcon),
              React.createElement('span', null, t('study.title')),
            ),
            React.createElement('div', { id: 'frost-study-sub', className: 'fsp-sub' }, t('study.phase.' + phase)),
          ),
          durationControl,
          React.createElement('div', {
            className: 'fsp-clock',
            role: 'timer',
            'aria-live': 'off',
            'aria-label': t('study.time.aria', { time }),
          }, time),
          React.createElement('div', { className: 'fsp-actions' },
            React.createElement('button', {
              type: 'button',
              id: 'frost-study-primary',
              className: 'fsp-btn fsp-primary',
              onClick: onPrimary,
            }, primaryLabel),
            showReset && React.createElement('button', {
              type: 'button',
              className: 'fsp-btn fsp-ghost',
              onClick: () => store.reset(),
            }, t('study.action.reset')),
            React.createElement('button', {
              type: 'button',
              className: 'fsp-exit',
              'aria-label': t('study.action.exit'),
              title: t('study.action.exit'),
              onClick: exitToToggle,
            }, React.createElement(CloseIcon)),
          ),
          React.createElement('span', {
            className: 'fsp-sr',
            role: 'status',
            'aria-live': 'polite',
            'aria-atomic': 'true',
          }, announce),
        );
      };
    }

    return {
      inject: ['theme', 'locale', 'slots'],
      apply(ctx) {
        ctx.effect(() => mount(ctx));
        ctx.effect(() => ctx.locale.register(STUDY_NS, STUDY_STRINGS));
        const studyStore = createStudyStore();
        ctx.effect(() => mountStudy(ctx, studyStore));
        ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
          name: 'conversation.input.right',
          id: 'frost-study-toggle',
          order: 0,
          locale: STUDY_NS,
        }, makeStudyToggle(studyStore)));
        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
          name: 'conversation.input.dock',
          id: 'frost-study-bar',
          order: 15,
          locale: STUDY_NS,
        }, makeStudyBar(studyStore)));
      },
    };

  },
});
