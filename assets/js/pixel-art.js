/* ═══════════════════════════════════════════════════════════════════════
   Cozy Illustrated RPG UI Icons (Smooth SVG) + Pixel Effects & 8-Bit SFX
   (Zero Pure Black · Warm #4a2511/#6b3a1a Outlines · pointer-events: none)
   ═══════════════════════════════════════════════════════════════════════ */

(function (global) {
  'use strict';

  function svgDataUrl(svgBody, vb = '0 0 24 24') {
    const raw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${svgBody}</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(raw);
  }

  // Smooth, cozy-illustrated RPG UI icons matching target Steam-indie mockup 1:1
  const SVG_ICONS = {
    // Plump glowing 5-point golden star (used on active tab, ribbon scrolls & clear buttons)
    icStarGold: svgDataUrl(`
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff8c2"/>
          <stop offset="48%" stop-color="#ffd24c"/>
          <stop offset="100%" stop-color="#e39620"/>
        </linearGradient>
      </defs>
      <path d="M12 2.2 L14.85 7.95 L21.2 8.88 L16.6 13.36 L17.68 19.68 L12 16.7 L6.32 19.68 L7.4 13.36 L2.8 8.88 L9.15 7.95 Z"
            fill="url(#sg)" stroke="#6b3a1a" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M12 4.9 L13.7 8.4 L17.4 9.0 L14.5 11.4"
            fill="none" stroke="#fffce3" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
    `),

    // Unchecked muted warm parchment star
    icStarDim: svgDataUrl(`
      <path d="M12 2.4 L14.75 8.0 L20.9 8.9 L16.45 13.25 L17.5 19.4 L12 16.5 L6.5 19.4 L7.55 13.25 L3.1 8.9 L9.25 8.0 Z"
            fill="#e5c897" stroke="#8a5a32" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M12 5.4 L13.5 8.4" fill="none" stroke="#f7e4be" stroke-width="1.1" stroke-linecap="round" opacity="0.75"/>
    `),

    // Cozy Earth globe wearing a festive red Santa hat with fluffy white trim & pom-pom
    icEarthHat: svgDataUrl(`
      <defs>
        <radialGradient id="egO" cx="38%" cy="38%" r="65%">
          <stop offset="0%" stop-color="#7cd4ff"/>
          <stop offset="55%" stop-color="#3c9be0"/>
          <stop offset="100%" stop-color="#2264a3"/>
        </radialGradient>
        <linearGradient id="egH" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f25764"/>
          <stop offset="60%" stop-color="#d42b3c"/>
          <stop offset="100%" stop-color="#9c1a27"/>
        </linearGradient>
      </defs>
      <circle cx="13" cy="16.5" r="9.2" fill="url(#egO)" stroke="#4a2511" stroke-width="1.7"/>
      <path d="M7.5 13.5 C9.5 12, 12 12.8, 12.6 14.8 C13.2 16.5, 11 18.2, 11.4 20.5 C9 20.5, 7 18.8, 6.4 16.6 Z"
            fill="#66c774" stroke="#2d6e38" stroke-width="0.9" stroke-linejoin="round"/>
      <path d="M15.8 11.6 C18 12.2, 20.3 14.2, 20.8 16.8 C19 18, 17.6 17.5, 16.6 16.2 C15.6 14.8, 14.8 13, 15.8 11.6 Z"
            fill="#66c774" stroke="#2d6e38" stroke-width="0.9" stroke-linejoin="round"/>
      <ellipse cx="9.6" cy="13.2" rx="2.1" ry="1.1" fill="#ffffff" opacity="0.45" transform="rotate(-24 9.6 13.2)"/>
      <path d="M6.2 9.4 C8.2 3.4, 15.6 2.0, 21.8 7.0 C23.2 8.2, 23.6 9.8, 22.8 11.0 C19.8 8.8, 16.6 8.2, 13.0 8.5 Z"
            fill="url(#egH)" stroke="#4a2511" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="4.5" y="7.5" width="16.4" height="4.2" rx="2.1" fill="#fffaf0" stroke="#4a2511" stroke-width="1.5" transform="rotate(-12 12.7 9.6)"/>
      <circle cx="23.2" cy="10.4" r="2.6" fill="#fffaf0" stroke="#4a2511" stroke-width="1.5"/>
    `, '0 0 28 28'),

    // Warm radiant golden sun for HUD weather
    icSun: svgDataUrl(`
      <defs>
        <radialGradient id="sunG" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fff8bf"/>
          <stop offset="58%" stop-color="#ffd042"/>
          <stop offset="100%" stop-color="#e89420"/>
        </radialGradient>
      </defs>
      <g stroke="#b86214" stroke-width="2" stroke-linecap="round">
        <line x1="12" y1="2.2" x2="12" y2="5.0"/>
        <line x1="12" y1="19.0" x2="12" y2="21.8"/>
        <line x1="2.2" y1="12" x2="5.0" y2="12"/>
        <line x1="19.0" y1="12" x2="21.8" y2="12"/>
        <line x1="5.1" y1="5.1" x2="7.0" y2="7.0"/>
        <line x1="17.0" y1="17.0" x2="18.9" y2="18.9"/>
        <line x1="18.9" y1="5.1" x2="17.0" y2="7.0"/>
        <line x1="7.0" y1="17.0" x2="5.1" y2="18.9"/>
      </g>
      <circle cx="12" cy="12" r="5.3" fill="url(#sunG)" stroke="#6b3a1a" stroke-width="1.5"/>
    `),

    // Chibi front-view cozy tour bus (matching target mockup [交通] icon!)
    icBus: svgDataUrl(`
      <rect x="4" y="3.5" width="16" height="15" rx="3.2" fill="#e59e48" stroke="#4a2511" stroke-width="1.7"/>
      <rect x="5.8" y="5.5" width="12.4" height="6.2" rx="1.6" fill="#9bd8f5" stroke="#4a2511" stroke-width="1.3"/>
      <path d="M7.2 7.2 L10.2 7.2 L8.4 10.2 L6.8 10.2 Z" fill="#ffffff" opacity="0.6"/>
      <rect x="5.2" y="12.6" width="13.6" height="4.8" rx="1" fill="#4aa4c7" opacity="0.85"/>
      <circle cx="8" cy="15.2" r="1.4" fill="#fff5b8" stroke="#4a2511" stroke-width="1.1"/>
      <circle cx="16" cy="15.2" r="1.4" fill="#fff5b8" stroke="#4a2511" stroke-width="1.1"/>
      <rect x="6" y="18.5" width="3.2" height="2.6" rx="1" fill="#4a2511"/>
      <rect x="14.8" y="18.5" width="3.2" height="2.6" rx="1" fill="#4a2511"/>
    `),

    // Cozy retro mini camera (matching target mockup [打卡] icon!)
    icCam: svgDataUrl(`
      <path d="M8.4 5.5 L10 3.6 L14 3.6 L15.6 5.5 Z" fill="#8b96a6" stroke="#4a2511" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="3" y="5.6" width="18" height="13.6" rx="3" fill="#637082" stroke="#4a2511" stroke-width="1.7"/>
      <rect x="4.6" y="7.2" width="14.8" height="3.2" rx="1" fill="#b4bfcc" opacity="0.85"/>
      <circle cx="12" cy="12.8" r="4.3" fill="#dbe6f2" stroke="#4a2511" stroke-width="1.5"/>
      <circle cx="12" cy="12.8" r="2.5" fill="#468ac4" stroke="#4a2511" stroke-width="1.1"/>
      <circle cx="11.1" cy="11.9" r="0.9" fill="#ffffff" opacity="0.9"/>
      <circle cx="17.4" cy="8.6" r="1.1" fill="#f76b74"/>
    `),

    // Mini retro camera / guide icon for Xiaohongshu guide buttons
    icBook: svgDataUrl(`
      <rect x="3" y="6.2" width="18" height="12.8" rx="2.6" fill="#5e6b7c" stroke="#4a2511" stroke-width="1.7"/>
      <rect x="8.2" y="4.2" width="7.6" height="2.6" rx="1" fill="#8c99aa" stroke="#4a2511" stroke-width="1.4"/>
      <circle cx="12" cy="12.6" r="3.6" fill="#c6e3f7" stroke="#4a2511" stroke-width="1.4"/>
      <circle cx="12" cy="12.6" r="1.6" fill="#3a7ab5"/>
      <circle cx="11.3" cy="11.9" r="0.7" fill="#ffffff"/>
      <circle cx="17.5" cy="9" r="1" fill="#f05a65"/>
    `),

    // Clean warm parchment double-sheet copy icon
    icCopy: svgDataUrl(`
      <rect x="8.2" y="3.2" width="11.4" height="13.6" rx="2" fill="#f5d59c" stroke="#5e3216" stroke-width="1.6"/>
      <rect x="4.4" y="7.2" width="11.4" height="13.6" rx="2" fill="#fff7e2" stroke="#5e3216" stroke-width="1.6"/>
      <line x1="7.2" y1="11.4" x2="13" y2="11.4" stroke="#8a562c" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="7.2" y1="14.6" x2="13" y2="14.6" stroke="#8a562c" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="7.2" y1="17.6" x2="11" y2="17.6" stroke="#8a562c" stroke-width="1.5" stroke-linecap="round"/>
    `),

    // Glossy berry-red navigation pin for Amap buttons
    icPin: svgDataUrl(`
      <defs>
        <radialGradient id="pinG" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ff7a84"/>
          <stop offset="55%" stop-color="#db3242"/>
          <stop offset="100%" stop-color="#961d29"/>
        </radialGradient>
      </defs>
      <path d="M12 2.4 C7.4 2.4, 4.2 5.7, 4.2 10.1 C4.2 15.2, 10.3 20.6, 11.4 21.5 C11.75 21.8, 12.25 21.8, 12.6 21.5 C13.7 20.6, 19.8 15.2, 19.8 10.1 C19.8 5.7, 16.6 2.4, 12 2.4 Z"
            fill="url(#pinG)" stroke="#4a2511" stroke-width="1.7" stroke-linejoin="round"/>
      <circle cx="12" cy="9.9" r="3" fill="#fff7e6" stroke="#4a2511" stroke-width="1.2"/>
    `),

    // Warm wooden-handled magnifying glass for Zoom / Overview buttons
    icZoom: svgDataUrl(`
      <line x1="15.2" y1="15.2" x2="20.8" y2="20.8" stroke="#5e3216" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="15.2" y1="15.2" x2="20.4" y2="20.4" stroke="#c87b3b" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="10.4" cy="10.4" r="6.6" fill="#d8f0ff" stroke="#5e3216" stroke-width="2"/>
      <path d="M7.5 8.3 C8.4 6.9, 10.1 6.4, 11.6 6.8" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.9"/>
    `),

    // Crisp forest-green rounded checkmark
    icCheck: svgDataUrl(`
      <path d="M4.5 12.5 L9.8 17.8 L19.8 6.5" fill="none" stroke="#246336" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M4.5 12.5 L9.8 17.8 L19.8 6.5" fill="none" stroke="#45b55e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    `),

    // Warm brown speaker off
    icSpeakerOff: svgDataUrl(`
      <path d="M4 9.2 H7.8 L12.8 5.2 V18.8 L7.8 14.8 H4 Z" fill="#f7dca4" stroke="#522610" stroke-width="1.7" stroke-linejoin="round"/>
      <line x1="16" y1="9.2" x2="20.8" y2="14.8" stroke="#b3323e" stroke-width="2" stroke-linecap="round"/>
      <line x1="20.8" y1="9.2" x2="16" y2="14.8" stroke="#b3323e" stroke-width="2" stroke-linecap="round"/>
    `),

    // Warm brown speaker on
    icSpeakerOn: svgDataUrl(`
      <path d="M4 9.2 H7.8 L12.8 5.2 V18.8 L7.8 14.8 H4 Z" fill="#fce4a8" stroke="#522610" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M16 9.0 C17.6 10.6, 17.6 13.4, 16 15.0" fill="none" stroke="#2b7a3d" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M18.8 6.6 C21.5 9.6, 21.5 14.4, 18.8 17.4" fill="none" stroke="#2b7a3d" stroke-width="1.9" stroke-linecap="round"/>
    `)
  };

  // True 16-bit pixel sprites (reserved for pixel particles, bear poke hearts & Stardrop)
  const PALETTE = {
    '.': null,
    'k': '#4a2511',
    'w': '#ffffff',
    'p': '#ff8cc4',
    'v': '#9b59d0',
    'V': '#6b2ca3',
    'r': '#d93d4e',
    't': '#48b26a',
    'T': '#1f6336',
    'y': '#ffe463',
    'a': '#57b8f5'
  };

  const PIXEL_ICONS = {
    icHeart: [
      '.kkk...kkk.',
      'krrrk.krrrk',
      'krwrrkrrrrk',
      'krrrrrrrrrk',
      '.krrrrrrrk.',
      '..krrrrrk..',
      '...krrrk...',
      '....krk....',
      '.....k.....'
    ],
    icStardrop: [
      '......tt......',
      '.....tttt.....',
      '......tT......',
      '.....kkkk.....',
      '....kvvvvk....',
      '..kkvvppvvkk..',
      '.kvvvpwwpvvvk.',
      'kvvvvppppvvvvk',
      '.kkvvvvvvvvkk.',
      '..kvvvVVvvvk..',
      '.kvvvV..Vvvvk.',
      '.kVVk....kVVk.',
      '..kk......kk..'
    ],
    sparkle: [
      '....w....',
      '....y....',
      '...ywy...',
      'wywwwwwyw',
      '...ywy...',
      '....y....',
      '....w....'
    ],
    pxStarGold: [
      '...y...',
      '..ywy..',
      'yywwwyy',
      '.ywywy.',
      '..ywy..',
      '.y...y.'
    ],
    pxStarRed: [
      '...r...',
      '..rwr..',
      'rrwwwrr',
      '.rprpr.',
      '..rpr..',
      '.r...r.'
    ],
    pxStarWhite: [
      '...w...',
      '...w...',
      '.wwwww.',
      '...w...',
      '...w...'
    ],
    snowflake: [
      '....a....',
      '.a..w..a.',
      '..a.w.a..',
      '...awa...',
      'awwwwwwwa',
      '...awa...',
      '..a.w.a..',
      '.a..w..a.',
      '....a....'
    ]
  };

  const cache = {};
  function getSprite(name, scale = 2) {
    if (SVG_ICONS[name]) return SVG_ICONS[name];
    const key = `${name}_${scale}`;
    if (!cache[key] && PIXEL_ICONS[name]) {
      const m = PIXEL_ICONS[name];
      const c = document.createElement('canvas');
      c.width = m[0].length * scale;
      c.height = m.length * scale;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      for (let y = 0; y < m.length; y++) {
        for (let x = 0; x < m[y].length; x++) {
          const col = PALETTE[m[y][x]];
          if (col) {
            ctx.fillStyle = col;
            ctx.fillRect(x * scale, y * scale, scale, scale);
          }
        }
      }
      cache[key] = c.toDataURL('image/png');
    }
    return cache[key] || '';
  }

  function startPixelSnow(canvas, count = 56) {
    if (!canvas) return () => {};
    const ctx = canvas.getContext('2d');
    let rafId = null;
    let running = true;
    const flakes = [];
    const twinkles = [];

    function resize() {
      const w = canvas.clientWidth || (canvas.parentElement && canvas.parentElement.clientWidth) || window.innerWidth || 390;
      const h = canvas.clientHeight || (canvas.parentElement && canvas.parentElement.clientHeight) || window.innerHeight || 844;
      canvas.width = Math.ceil(w / 2);
      canvas.height = Math.ceil(h / 2);
      ctx.imageSmoothingEnabled = false;
    }
    resize();

    for (let i = 0; i < count; i++) {
      const layer = i < count * 0.5 ? 0 : i < count * 0.82 ? 1 : 2;
      flakes.push({
        layer,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vy: layer === 0 ? 0.15 + Math.random() * 0.11 : layer === 1 ? 0.28 + Math.random() * 0.16 : 0.44 + Math.random() * 0.22,
        swayAmp: layer === 0 ? 0.09 : layer === 1 ? 0.18 : 0.30,
        swayFreq: 0.011 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2
      });
    }

    // Add slowly twinkling golden & white pixel stars across the winter night sky
    const starCount = Math.max(16, Math.round(count * 0.36));
    for (let i = 0; i < starCount; i++) {
      twinkles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        gold: i % 3 !== 0,
        speed: 0.022 + Math.random() * 0.028,
        phase: Math.random() * Math.PI * 2,
        big: i % 4 === 0
      });
    }

    let frame = 0;
    function tick() {
      if (!running) return;
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Twinkling golden/white pixel stars
      for (let i = 0; i < twinkles.length; i++) {
        const s = twinkles[i];
        const pulse = 0.5 + 0.5 * Math.sin(frame * s.speed + s.phase);
        if (pulse < 0.22) continue;
        const sx = Math.round(s.x);
        const sy = Math.round(s.y);
        const alpha = (pulse * 0.92).toFixed(2);
        ctx.fillStyle = s.gold ? `rgba(255, 224, 118, ${alpha})` : `rgba(255, 250, 238, ${alpha})`;
        ctx.fillRect(sx, sy, 1, 1);
        if (pulse > 0.58) {
          ctx.fillStyle = s.gold ? `rgba(255, 206, 92, ${(pulse * 0.65).toFixed(2)})` : `rgba(218, 240, 255, ${(pulse * 0.65).toFixed(2)})`;
          ctx.fillRect(sx - 1, sy, 1, 1);
          ctx.fillRect(sx + 1, sy, 1, 1);
          ctx.fillRect(sx, sy - 1, 1, 1);
          ctx.fillRect(sx, sy + 1, 1, 1);
        }
        if (s.big && pulse > 0.84) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(sx, sy, 1, 1);
          ctx.fillStyle = s.gold ? 'rgba(255, 230, 140, 0.52)' : 'rgba(255, 255, 255, 0.52)';
          ctx.fillRect(sx - 2, sy, 1, 1);
          ctx.fillRect(sx + 2, sy, 1, 1);
          ctx.fillRect(sx, sy - 2, 1, 1);
          ctx.fillRect(sx, sy + 2, 1, 1);
        }
      }

      // 2. Layered snowfall
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy;
        f.x += Math.sin(frame * f.swayFreq + f.phase) * f.swayAmp;
        if (f.y > canvas.height + 6) { f.y = -6; f.x = Math.random() * canvas.width; }
        if (f.x < -6) f.x = canvas.width + 6;
        if (f.x > canvas.width + 6) f.x = -6;

        const rx = Math.round(f.x);
        const ry = Math.round(f.y);
        if (f.layer === 0) {
          ctx.fillStyle = 'rgba(255,255,255,0.6)';
          ctx.fillRect(rx, ry, 1, 1);
        } else if (f.layer === 1) {
          ctx.fillStyle = 'rgba(214,238,255,0.8)';
          ctx.fillRect(rx, ry - 1, 1, 3);
          ctx.fillRect(rx - 1, ry, 3, 1);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(rx, ry, 1, 1);
        } else {
          ctx.fillStyle = 'rgba(186,226,255,0.86)';
          ctx.fillRect(rx - 1, ry - 1, 3, 3);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(rx, ry - 2, 1, 5);
          ctx.fillRect(rx - 2, ry, 5, 1);
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }

  let festivePool = null;
  function getFestivePool() {
    if (!festivePool) {
      festivePool = [
        { src: getSprite('pxStarGold', 2), w: 12, h: 11 },
        { src: getSprite('pxStarRed', 2), w: 11, h: 10 },
        { src: getSprite('pxStarWhite', 2), w: 9, h: 9 },
        { src: getSprite('sparkle', 2), w: 12, h: 12 }
      ];
    }
    return festivePool;
  }

  function burstFestiveStars(clientX, clientY, count = 5, ring = false) {
    if (typeof clientX !== 'number' || typeof clientY !== 'number') return;
    const pool = getFestivePool();
    for (let i = 0; i < count; i++) {
      const pick = pool[ring ? (i % pool.length) : Math.floor(Math.random() * pool.length)];
      const img = document.createElement('img');
      img.src = pick.src;
      img.className = 'xmas-click-particle';
      img.width = pick.w;
      img.height = pick.h;
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');

      const angle = (Math.PI * 2 * i) / count + (ring ? 0 : (Math.random() - 0.5) * 0.45);
      const speed = ring ? (24 + Math.random() * 18) : (18 + Math.random() * 28);
      img.style.left = (clientX - pick.w / 2) + 'px';
      img.style.top = (clientY - pick.h / 2) + 'px';
      img.style.setProperty('--dx', (Math.cos(angle) * speed).toFixed(1) + 'px');
      img.style.setProperty('--dy', (Math.sin(angle) * speed - (ring ? 10 : 15)).toFixed(1) + 'px');
      img.style.setProperty('--fall', (22 + Math.random() * 26).toFixed(1) + 'px');
      img.style.setProperty('--rot', ((Math.random() - 0.5) * 28).toFixed(1) + 'deg');

      document.body.appendChild(img);
      setTimeout(() => img.remove(), 860);
    }
  }

  function initStarlightClickEffect() {
    let lastBurst = 0;
    document.addEventListener('pointerdown', (e) => {
      if (typeof e.clientX !== 'number' || typeof e.clientY !== 'number') return;
      const now = Date.now();
      if (now - lastBurst < 75) return;
      lastBurst = now;
      burstFestiveStars(e.clientX, e.clientY, 4 + (Math.random() > 0.45 ? 1 : 0), false);
    }, { passive: true });
  }

  const PixelSFX = {
    enabled: false,
    ctx: null,
    ensureCtx() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    },
    tone(freq, dur = 0.08, type = 'square', delay = 0, vol = 0.055) {
      if (!this.enabled) return;
      this.ensureCtx();
      if (!this.ctx) return;
      try {
        const t0 = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(vol, t0);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.01);
      } catch (_) {}
    },
    click()   { this.tone(540, 0.04, 'square', 0, 0.038); },
    tick()    { this.tone(660, 0.045, 'triangle', 0, 0.055); this.tone(880, 0.055, 'triangle', 0.04, 0.055); },
    poke()    { this.tone(587, 0.055, 'triangle', 0, 0.065); this.tone(784, 0.065, 'triangle', 0.055, 0.065); this.tone(1046, 0.09, 'triangle', 0.11, 0.065); },
    tv()      { [440, 554, 659, 880].forEach((f, i) => this.tone(f, 0.065, 'triangle', i * 0.05, 0.055)); },
    clear()   { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.085, 'square', i * 0.06, 0.042)); },
    heal()    { [523, 587, 659, 784, 880, 1046].forEach((f, i) => this.tone(f, 0.065, 'triangle', i * 0.042, 0.065)); },
    victory() { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => this.tone(f, 0.11, 'square', i * 0.085, 0.048)); }
  };

  global.PixelArt = {
    getSprite,
    startPixelSnow,
    burstFestiveStars,
    initStarlightClickEffect,
    sfx: PixelSFX,
    imgTag(name, scale = 2, cls = null, sizeW = null) {
      const src = getSprite(name, scale);
      const isSvg = Boolean(SVG_ICONS[name]);
      const finalCls = cls !== null ? cls : (isSvg ? 'ui-ico' : 'px-ico');
      const style = sizeW ? ` style="width:${sizeW}px;height:auto"` : '';
      return `<img src="${src}" class="${finalCls}" alt="" aria-hidden="true"${style} />`;
    }
  };
})(window);
