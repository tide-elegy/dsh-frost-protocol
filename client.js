window.__ModuleLoader__.load({
  id: '@local/dsh-frost-protocol',
  factory(require) {
    const SOURCE = 'dsh-frost-protocol';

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

    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(() => mount(ctx));
      },
    };

  },
});
