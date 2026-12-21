/* ═══════════════════════════════════════════════════════════════════════
   地球旅行online | 澳门 — FINAL STEAM-GRADE PIXEL RPG EDITION
   Unified goToStep(index) · Phased Sleigh Loader · 1:1 Rounded Wood UI
   ═══════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const PA = window.PixelArt;

  // ═════════════════════════════════════════════════════════════════════
  // 1. LANDMARK WAYPOINTS (0–100% Space on Clean 512x288 Macau Pixel Map)
  // ═════════════════════════════════════════════════════════════════════

  // Exact 16:9 Percentage Coordinates Locked to Clean 512x288 Macau Pixel Map
  const ROUTE_NODES = [
    { x: 21,   y: 30 },  // 0: 出发 (半岛左上入澳桥口)
    { x: 34.5, y: 29 },  // 1: 01 大三巴 (紧贴大三巴牌坊建筑正下方广场)
    { x: 54,   y: 19 },  // 2: 02 东望洋 (紧贴顶部东望洋灯塔正下方)
    { x: 55,   y: 32 },  // 3: 03 永利 (紧挨新葡京/永利金色地标下方陆地)
    { x: 64,   y: 34 },  // 4: 04 美高梅 (紧邻03，半岛东南角靠海建筑、跨海大桥入口)
    { x: 74,   y: 29 },  // 5: 跨海大桥北口过渡点
    { x: 74,   y: 63 },  // 6: 跨海大桥南口过渡点
    { x: 84,   y: 77 },  // 7: 05 伦敦人/巴黎人 (巴黎铁塔与大本钟之间)
    { x: 62,   y: 78 },  // 8: 06 官也街 (氹仔中下彩色欧式小屋街区正中)
    { x: 38,   y: 76 }   // 9: 返程 (氹仔左下跨海大桥返程入口)
  ];

  const PACKING_LIST = [
    { id: 'p1', text: '港澳通行证（确认签注在有效期内）' },
    { id: 'p2', text: '身份证' },
    { id: 'p3', text: '充电宝 + 数据线' },
    { id: 'p4', text: '支付宝提前开通【澳门巴士码】' },
    { id: 'p5', text: '境外流量包（提前买好）' },
    { id: 'p6', text: '舒适好走的鞋子' }
  ];

  const FORTUNES = [
    '精灵们今天心情极佳！拱北过关丝滑不排队，永利发财树好运直接拉满！',
    '今日星辰闪耀：美高梅免费奶茶甜度刚好，大三巴优衣库斜坡一拍就出人生大片！',
    '冬日精灵悄悄告诉你：18:00 准时蹲到伦敦人天使灯亮灯，一整年都会被温柔星光包围！',
    '今日幸运加成：澳门巴士 17 路刚好进站不等待，官也街蛋挞刚好新鲜出炉热乎乎！',
    '精灵占卜大吉：走星际娱乐场 30 秒直达发财树绝不迷路，20:20 返程大巴稳稳满载而归！'
  ];

  const POKE_LINES = [
    '圣诞快乐！今天也是闪闪发光的一天✨',
    '快去美高梅领热乎乎的免费奶茶呀！',
    '18:00伦敦人亮灯超浪漫的，冲！',
    '嗅嗅…官也街的蛋挞和圣诞夜风也太香啦！',
    '大三巴和东望洋新街今天一定出人生大片！',
    '叮叮当~再戳我头上的冬青果要亮灯啦✨'
  ];

  const STOPS = [
    {
      id: 'stop-depart',
      kind: 'depart',
      num: '',
      tabName: '出发',
      title: '出发 · 莞 → 抵达 · 澳',
      routeNodeIdx: 0,
      pinX: 21,
      pinY: 30,
      pinText: '出发',
      dialogue: '圣诞快乐！证件带齐，开心出发✨',
      busOutbound: '07:55 万象汇广场公交站（往松山湖方向）上车，直达澳门拱北口岸',
      borderTip: '大巴终点下车，经拱北口岸过关入澳（约需 20–30 分钟）',
      outboundImage: {
        src: 'assets/images/bus-outbound.png',
        title: '去程大巴班次图（07:55 万象汇上车）'
      }
    },
    {
      id: 'stop-01',
      kind: 'spot',
      num: '01',
      tabName: '大三巴',
      title: '01 大三巴牌坊',
      routeNodeIdx: 1,
      pinX: 34.5,
      pinY: 29,
      pinText: '01',
      dialogue: '第一站大三巴！17路公交出发咯~',
      lootMsg: '获得道具【复古胶片记忆 ×1】',
      lootShort: '复古胶片记忆 ×1（01 大三巴牌坊）',
      traffic: {
        lines: [
          '拱北口岸右转<strong>【下层巴士总站】</strong>乘坐 17 路公交车，至<strong>【新胜街】</strong>下车步行 4 分钟',
          '澳门公交 6 MOP，支付宝搜<strong>【澳门巴士码】</strong>直接刷'
        ],
        amapButtons: [
          { label: '导航去大三巴牌坊', name: '大三巴牌坊', lat: 22.1976, lng: 113.5409 }
        ],
        bus17Diagram: true
      },
      checkin: {
        lines: [],
        xhsLinks: [
          {
            label: '大三巴拍照参考',
            btnText: '小红书攻略',
            url: 'https://xhslink.com/o/4tqgTtevznV',
            copyText: '大三巴拍照参考 https://xhslink.com/o/4tqgTtevznV 复制口令打开【小红书】查看笔记'
          },
          {
            label: '优衣库斜坡机位',
            btnText: '拍照机位',
            url: 'https://xhslink.com/o/3bn0atry8c5',
            copyText: '大三巴优衣库斜坡机位 https://xhslink.com/o/3bn0atry8c5 复制口令打开【小红书】查看机位'
          }
        ]
      }
    },
    {
      id: 'stop-02',
      kind: 'spot',
      num: '02',
      tabName: '东望洋',
      title: '02 东望洋新街',
      routeNodeIdx: 2,
      pinX: 54,
      pinY: 19,
      pinText: '02',
      dialogue: '东望洋新街，拍新葡京同框大片！',
      lootMsg: '解锁成就【电影感机位大师】',
      lootShort: '电影感机位大师（02 东望洋新街）',
      traffic: {
        lines: ['步行导航至<strong>「东望洋新街」</strong>或<strong>「美佳大厦」</strong>'],
        amapButtons: [
          { label: '导航去东望洋新街', name: '东望洋新街', lat: 22.1955, lng: 113.5465 },
          { label: '导航去美佳大厦', name: '美佳大厦', lat: 22.1958, lng: 113.5469 }
        ]
      },
      checkin: {
        lines: [],
        xhsLinks: [
          {
            label: '东望洋新街拍照机位',
            btnText: '小红书攻略',
            url: 'https://xhslink.com/o/3bn0atry8c5',
            copyText: '东望洋新街拍照机位 https://xhslink.com/o/3bn0atry8c5 复制口令打开【小红书】查看机位'
          }
        ]
      }
    },
    {
      id: 'stop-03',
      kind: 'spot',
      num: '03',
      tabName: '永利',
      title: '03 澳门永利酒店（发财树）',
      routeNodeIdx: 3,
      pinX: 55,
      pinY: 32,
      pinText: '03',
      dialogue: '走星际娱乐场，30秒直达发财树~',
      lootMsg: '触发强力 Buff【2027 财运 +99%】',
      lootShort: '2027 财运 +99%（03 永利发财树）',
      traffic: {
        lines: ['步行导航至<strong>「星际娱乐场」</strong>'],
        amapButtons: [
          { label: '导航去星际娱乐场', name: '星际娱乐场', lat: 22.1897, lng: 113.5481 }
        ]
      },
      checkin: {
        lines: ['打卡永利发财树'],
        xhsLinks: [
          {
            label: '30秒找到澳门发财树（路痴友好）',
            btnText: '路线指引',
            url: 'https://xhslink.com/o/7OhmRUHAwkG',
            copyText: '30秒带你找到澳门发财树！不绕路！路痴友好 https://xhslink.com/o/7OhmRUHAwkG 复制口令打开【小红书】查看路线'
          }
        ]
      }
    },
    {
      id: 'stop-04',
      kind: 'spot',
      num: '04',
      tabName: '美高梅',
      title: '04 澳门美高梅',
      routeNodeIdx: 4,
      pinX: 64,
      pinY: 34,
      pinText: '04',
      dialogue: '快去美高梅领热乎乎的免费奶茶呀！',
      isHealStage: true,
      lootMsg: '饮用【免费奶茶+小吃】，体力值 +80 瞬间回满！',
      lootShort: '免费奶茶+小吃 体力回满（04 美高梅）',
      traffic: {
        lines: ['从永利步行几分钟即达'],
        amapButtons: [
          { label: '导航去澳门美高梅', name: '澳门美高梅', lat: 22.1856, lng: 113.5474 }
        ]
      },
      checkin: {
        lines: ['<strong>免费福利：</strong>到饮品吧台找工作人员免费领奶茶 + 小吃'],
        xhsLinks: [
          {
            label: '澳门圣诞树机位攻略',
            btnText: '小红书攻略',
            url: 'https://xhslink.com/o/9aHOKRrKUp1',
            copyText: '澳门圣诞树机位攻略 https://xhslink.com/o/9aHOKRrKUp1 复制口令打开【小红书】查看攻略'
          }
        ]
      }
    },
    {
      id: 'stop-05',
      kind: 'spot',
      num: '05',
      tabName: '伦敦人',
      title: '05 伦敦人 + 巴黎人 + 威尼斯人',
      routeNodeIdx: 7,
      pinX: 84,
      pinY: 77,
      pinText: '05',
      dialogue: '18:00伦敦人亮灯超浪漫的，冲！',
      lootMsg: '触发限时奇观【18:00 天使灯亮灯】',
      lootShort: '18:00 天使灯奇观（05 伦敦人/巴黎人）',
      traffic: {
        lines: ['前往路氹区（伦敦人 / 巴黎人 / 威尼斯人）'],
        amapButtons: [
          { label: '导航去澳门伦敦人', name: '澳门伦敦人', lat: 22.1458, lng: 113.5653 },
          { label: '导航去澳门巴黎人', name: '澳门巴黎人', lat: 22.1436, lng: 113.5625 },
          { label: '导航去澳门威尼斯人', name: '澳门威尼斯人', lat: 22.1483, lng: 113.5600 }
        ]
      },
      checkin: {
        lines: [
          { highlight: true, html: '伦敦人天使灯（<span class="highlight-1800-inline"><strong>每晚 18:00 亮灯</strong></span>）' },
          '巴黎人倒挂圣诞树'
        ],
        xhsLinks: [
          {
            label: '不走回头路圣诞打卡路线',
            btnText: '小红书攻略',
            url: 'https://xhslink.com/o/8E2OOnGmZu',
            copyText: '澳门超全不走回头路圣诞打卡路线 https://xhslink.com/o/8E2OOnGmZu 复制口令打开【小红书】查看路线'
          },
          {
            label: '巴黎人必拍机位',
            btnText: '小红书攻略',
            url: 'https://xhslink.com/o/5C5ZzWe2XFC',
            copyText: '巴黎人必拍机位大测评 https://xhslink.com/o/5C5ZzWe2XFC 复制口令打开【小红书】查看笔记'
          }
        ]
      }
    },
    {
      id: 'stop-06',
      kind: 'spot',
      num: '06',
      tabName: '官也街',
      title: '06 官也街（亲吻墙）',
      routeNodeIdx: 8,
      pinX: 62,
      pinY: 78,
      pinText: '06',
      dialogue: '夜游官也街逛吃，打卡亲吻墙~',
      lootMsg: '获得收藏【澳门夜色治愈回忆】',
      lootShort: '澳门夜色治愈回忆（06 官也街）',
      traffic: {
        lines: ['步行导航至<strong>「官也街辉记海鲜」</strong>'],
        amapButtons: [
          { label: '导航去官也街辉记海鲜', name: '官也街辉记海鲜', lat: 22.1530, lng: 113.5564 }
        ]
      },
      checkin: {
        lines: ['官也街逛吃、打卡亲吻墙'],
        xhsLinks: [
          {
            label: '晚上的官也街超有感觉',
            btnText: '小红书攻略',
            url: 'https://xhslink.com/o/2CXB0tk5mFr',
            copyText: '喜欢晚上的官也街 澳门的小街道好有感觉 https://xhslink.com/o/2CXB0tk5mFr 复制口令打开【小红书】查看笔记'
          }
        ]
      }
    },
    {
      id: 'stop-return',
      kind: 'return',
      num: '',
      tabName: '返程',
      title: '返程 · 澳 → 抵达 · 莞',
      routeNodeIdx: 9,
      pinX: 38,
      pinY: 76,
      pinText: '返程',
      dialogue: '满载星光而归，圣诞快乐呀✨',
      toBorder: '步行到银河酒店，乘坐免费发财车到澳门拱北口岸',
      busReturn: '20:20 澳门拱北口岸上车，直达松山湖万象汇',
      amapButtons: [
        { label: '导航去澳门银河酒店', name: '澳门银河酒店', lat: 22.1495, lng: 113.5535 }
      ],
      extraImages: [
        { src: 'assets/images/bus-return.png', title: '返程大巴班次图（20:20）' },
        { src: 'assets/images/shuttle-timetable.jpg', title: '银河发财车时刻表' }
      ]
    }
  ];

  // ═════════════════════════════════════════════════════════════════════
  // 2. PERSISTED GAME STATE (Packing List + Cleared 01–06 + Stamina)
  // ═════════════════════════════════════════════════════════════════════

  const PACK_KEY = 'sdv_macau_pack_v7';
  const CLEAR_KEY = 'sdv_macau_cleared_v7';

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveSet(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    } catch (_) {}
  }

  const checkedPack = loadSet(PACK_KEY);
  const clearedStages = loadSet(CLEAR_KEY);

  let currentStepIndex = 0;
  let bearNodeIdx = 0;
  let bearPos = { x: ROUTE_NODES[0].x, y: ROUTE_NODES[0].y };
  let bearRAF = null;
  let scrollLockUntil = 0;
  let pokeIndex = 0;
  let toastTimer = null;
  const copyRegistry = {};

  function showToast(msg, duration = 2400) {
    const el = document.getElementById('px-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), duration);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(() => { PA.sfx.tick(); showToast('口令已复制，去小红书粘贴即可查看！'); })
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-9999px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      PA.sfx.tick();
      showToast('口令已复制，去小红书粘贴即可查看！');
    } catch (_) {
      showToast('请长按按钮复制链接');
    }
    document.body.removeChild(ta);
  }

  function amapMarkerUrl(t) {
    return `https://uri.amap.com/marker?position=${t.lng},${t.lat}&name=${encodeURIComponent(t.name)}&src=earth-online-macau&coordinate=wgs84&callnative=1`;
  }

  // ═════════════════════════════════════════════════════════════════════
  // 3. HUD STATS (Stamina + Progress 0/6 + Live Macau Weather Fallback)
  // ═════════════════════════════════════════════════════════════════════

  function computeStamina() {
    let val = 100;
    const order = ['stop-01', 'stop-02', 'stop-03', 'stop-04', 'stop-05', 'stop-06'];
    order.forEach(id => {
      if (!clearedStages.has(id)) return;
      if (id === 'stop-04') val = 100;
      else val = Math.max(25, val - 14);
    });
    return val;
  }

  function updateHudStats(justHealed = false) {
    const doneCount = STOPS.filter(s => s.kind === 'spot' && clearedStages.has(s.id)).length;
    const stamina = computeStamina();

    const fill = document.getElementById('stamina-fill');
    const valEl = document.getElementById('stamina-val');
    const progEl = document.getElementById('hud-progress-text');

    if (fill) {
      fill.style.width = `${stamina}%`;
      if (justHealed) {
        fill.classList.add('healing');
        setTimeout(() => fill.classList.remove('healing'), 1200);
      }
    }
    if (valEl) valEl.textContent = `${stamina}%`;
    if (progEl) progEl.textContent = `进度: ${doneCount}/6`;
  }

  function fetchMacauWeather() {
    const weatherEl = document.getElementById('hud-weather-text');
    if (!weatherEl || !window.fetch) return;
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 3200) : null;
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=22.1987&longitude=113.5439&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FShanghai&forecast_days=1';

    fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(data => {
        if (timer) clearTimeout(timer);
        if (!data || !data.daily) return;
        const tMin = Math.round(data.daily.temperature_2m_min[0]);
        const tMax = Math.round(data.daily.temperature_2m_max[0]);
        if (!Number.isNaN(tMin) && !Number.isNaN(tMax)) {
          weatherEl.textContent = `${tMin}°~${tMax}°C`;
        }
      })
      .catch(() => {});
  }

  // ═════════════════════════════════════════════════════════════════════
  // 4. SPLASH SCREEN -> PHASED SLEIGH-LED LOADING SCREEN (2.6s)
  // ═════════════════════════════════════════════════════════════════════

  let stopSplashSnow = () => {};
  let stopLoadSnow = () => {};

  function setLoadingProgress(pct, msg, isDone = false) {
    const fill = document.getElementById('loading-bar-fill');
    const sleigh = document.getElementById('loading-sleigh-runner');
    const msgEl = document.getElementById('loading-msg');
    const pctEl = document.getElementById('loading-pct');

    if (fill) fill.style.width = `${pct}%`;
    if (sleigh) sleigh.style.left = `${pct}%`;
    if (msgEl) {
      msgEl.textContent = msg;
      msgEl.classList.toggle('done', isDone);
    }
    if (pctEl) pctEl.textContent = `${pct}%`;
  }

  function runPhasedLoading() {
    const loadingEl = document.getElementById('loading-screen');
    const appShell = document.getElementById('app-shell');
    const mainSnow = document.getElementById('main-snow-canvas');
    if (!loadingEl) return;

    // Show solid opaque loading screen IMMEDIATELY behind fading splash (zero spoiler!)
    loadingEl.classList.remove('leaving');
    loadingEl.classList.add('show');
    loadingEl.setAttribute('aria-hidden', 'false');
    stopLoadSnow = PA.startPixelSnow(document.getElementById('loading-snow-canvas'));
    setLoadingProgress(0, '正在连接澳门服务器...', false);

    // Stage 1: 0% -> 35% (begins right as splash cross-fades out)
    setTimeout(() => {
      setLoadingProgress(35, '正在连接澳门服务器...', false);
    }, 360);

    // Stage 2: 35% -> 72% (realistic pause)
    setTimeout(() => {
      setLoadingProgress(72, '正在铺设大三巴冬日雪景...', false);
    }, 1120);

    // Stage 3: 72% -> 92%
    setTimeout(() => {
      setLoadingProgress(92, '正在打包美高梅免费奶茶...', false);
    }, 1860);

    // Stage 4: 100% -> "★ 欢迎降落到 澳门！" (hold 0.48s then reveal main UI cleanly!)
    setTimeout(() => {
      PA.sfx.clear();
      setLoadingProgress(100, '★ 欢迎降落到 澳门！', true);
    }, 2380);

    setTimeout(() => {
      // Unveil main app underneath right as loading screen begins fading out
      if (appShell) appShell.classList.add('revealed');
      if (mainSnow) mainSnow.classList.add('revealed');
      PA.startPixelSnow(mainSnow);
      positionBearAndBubble(bearPos.x, bearPos.y);

      loadingEl.classList.remove('show');
      loadingEl.classList.add('leaving');
      loadingEl.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');

      setTimeout(() => {
        stopLoadSnow();
        loadingEl.style.display = 'none';
        positionBearAndBubble(bearPos.x, bearPos.y);
      }, 450);
    }, 2880);
  }

  function setupSplash() {
    const splash = document.getElementById('splash-screen');
    const enterBtn = document.getElementById('game-enter-btn');
    stopSplashSnow = PA.startPixelSnow(document.getElementById('splash-snow-canvas'));

    if (enterBtn) {
      let entering = false;
      enterBtn.addEventListener('click', () => {
        if (entering) return;
        entering = true;
        PA.sfx.click();

        // Mount opaque loading screen underneath FIRST so fading splash NEVER reveals main page!
        runPhasedLoading();
        splash.classList.add('leaving');
        setTimeout(() => {
          stopSplashSnow();
          splash.style.display = 'none';
        }, 360);
      });
    }
  }

  // ═════════════════════════════════════════════════════════════════════
  // 5. PURE 16-BIT WINTER MACAU MAP + BEAR + SMART FLOATING BUBBLE
  // ═════════════════════════════════════════════════════════════════════

  function renderMapPins() {
    const host = document.getElementById('map-pins-overlay');
    if (!host) return;
    host.innerHTML = STOPS.map((st, idx) => {
      const isCleared = st.kind === 'spot' && clearedStages.has(st.id);
      const starHtml = isCleared ? PA.imgTag('icStarGold', 1, 'ui-ico', 10) : '';
      return `
        <button type="button"
                class="map-pin ${idx === currentStepIndex ? 'active' : ''} ${isCleared ? 'cleared' : ''}"
                data-pin-idx="${idx}"
                style="left:${st.pinX}%;top:${st.pinY}%"
                aria-label="定位到${st.title}">
          ${starHtml}<span>${st.pinText}</span>
        </button>
      `;
    }).join('');

    host.querySelectorAll('.map-pin').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        PA.sfx.click();
        const r = btn.getBoundingClientRect();
        PA.burstFestiveStars(r.left + r.width / 2, r.top + r.height / 2, 8, true);
        goToStep(Number(btn.dataset.pinIdx), { scroll: true });
      });
    });
  }

  function renderMapSparkles() {
    const host = document.getElementById('map-sparkles-overlay');
    if (!host) return;
    const spots = [
      { x: 33.5, y: 21.5, delay: '0s',    size: 11 }, // 大三巴顶圣诞星光
      { x: 55.5, y: 24.5, delay: '0.7s',  size: 11 }, // 永利发财树星光
      { x: 64.5, y: 26.5, delay: '1.3s',  size: 10 }, // 美高梅灯饰星光
      { x: 84.5, y: 69.0, delay: '0.35s', size: 12 }, // 伦敦人/巴黎人天使灯星光
      { x: 62.5, y: 70.5, delay: '1.05s', size: 10 }  // 官也街夜色星光
    ];
    const src = PA.getSprite('sparkle', 2);
    host.innerHTML = spots.map(s => `
      <img class="map-twinkle-sparkle px-art"
           src="${src}"
           style="left:${s.x}%;top:${s.y}%;width:${s.size}px;animation-delay:${s.delay}"
           alt="" aria-hidden="true" />
    `).join('');
  }

  function positionBubble(xPct, yPct) {
    const vp = document.getElementById('map-viewport');
    const bubble = document.getElementById('map-float-bubble');
    const tail = document.getElementById('map-bubble-tail');
    if (!vp || !bubble) return;

    const mapW = vp.clientWidth || 350;
    const mapH = vp.clientHeight || 197;
    const bx = (xPct / 100) * mapW;
    const by = (yPct / 100) * mapH;

    const bw = bubble.offsetWidth || 136;
    const bh = bubble.offsetHeight || 32;
    const pad = 6;

    bubble.classList.remove('side-right', 'side-left');

    // If bear is in the top third of the map, place bubble beside its head (right or left)
    // so neither the top border nor the pin badge beneath the bear is ever covered!
    let left, top;
    if (by - 34 - bh < 6) {
      top = Math.max(6, Math.min(mapH - bh - 6, by - 32));
      if (bx + 18 + bw <= mapW - pad) {
        left = bx + 18;
        bubble.classList.add('side-right');
        if (tail) { tail.style.left = ''; tail.style.right = ''; }
      } else {
        left = Math.max(pad, bx - 18 - bw);
        bubble.classList.add('side-left');
        if (tail) { tail.style.left = ''; tail.style.right = ''; }
      }
    } else {
      top = by - 34 - bh;
      left = bx - bw / 2;
      if (left < pad) left = pad;
      if (left + bw > mapW - pad) left = Math.max(pad, mapW - pad - bw);
      if (tail) {
        tail.style.right = '';
        tail.style.left = `${Math.max(12, Math.min(bw - 12, bx - left))}px`;
      }
    }

    bubble.style.left = `${left}px`;
    bubble.style.top = `${top}px`;
  }

  function positionBearAndBubble(xPct, yPct) {
    const actor = document.getElementById('bear-actor');
    if (actor) {
      actor.style.left = `${xPct}%`;
      actor.style.top = `${yPct}%`;
    }
    positionBubble(xPct, yPct);
  }

  function setBubbleText(text) {
    const el = document.getElementById('map-bubble-text');
    if (el) el.textContent = text;
    requestAnimationFrame(() => positionBubble(bearPos.x, bearPos.y));
  }

  function hopBearToNode(targetNodeIdx) {
    const actor = document.getElementById('bear-actor');
    if (!actor) return;
    if (bearRAF) cancelAnimationFrame(bearRAF);

    const waypoints = [{ x: bearPos.x, y: bearPos.y }];
    if (targetNodeIdx > bearNodeIdx) {
      for (let i = bearNodeIdx + 1; i <= targetNodeIdx; i++) waypoints.push(ROUTE_NODES[i]);
    } else if (targetNodeIdx < bearNodeIdx) {
      for (let i = bearNodeIdx - 1; i >= targetNodeIdx; i--) waypoints.push(ROUTE_NODES[i]);
    } else {
      waypoints.push(ROUTE_NODES[targetNodeIdx]);
    }

    const segLengths = [];
    let totalLen = 0;
    for (let i = 0; i < waypoints.length - 1; i++) {
      const d = Math.hypot(waypoints[i + 1].x - waypoints[i].x, waypoints[i + 1].y - waypoints[i].y);
      segLengths.push(d);
      totalLen += d;
    }

    if (totalLen < 0.5) {
      bearNodeIdx = targetNodeIdx;
      bearPos = { x: ROUTE_NODES[targetNodeIdx].x, y: ROUTE_NODES[targetNodeIdx].y };
      positionBearAndBubble(bearPos.x, bearPos.y);
      actor.classList.remove('hopping');
      actor.classList.add('idle');
      return;
    }

    actor.classList.remove('idle');
    actor.classList.add('hopping');

    const duration = Math.min(880, Math.max(360, totalLen * 11));
    const startTime = performance.now();

    function step(now) {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const distTarget = eased * totalLen;

      let acc = 0;
      let curX = waypoints[waypoints.length - 1].x;
      let curY = waypoints[waypoints.length - 1].y;
      let segDx = 0;

      for (let i = 0; i < segLengths.length; i++) {
        const len = segLengths[i];
        if (acc + len >= distTarget || i === segLengths.length - 1) {
          const localT = len > 0 ? Math.min(1, Math.max(0, (distTarget - acc) / len)) : 1;
          segDx = waypoints[i + 1].x - waypoints[i].x;
          curX = waypoints[i].x + segDx * localT;
          curY = waypoints[i].y + (waypoints[i + 1].y - waypoints[i].y) * localT;
          break;
        }
        acc += len;
      }

      if (Math.abs(segDx) > 0.2) actor.classList.toggle('facing-left', segDx < 0);
      bearPos = { x: curX, y: curY };
      positionBearAndBubble(curX, curY);

      if (t < 1) {
        bearRAF = requestAnimationFrame(step);
      } else {
        bearNodeIdx = targetNodeIdx;
        bearPos = { x: ROUTE_NODES[targetNodeIdx].x, y: ROUTE_NODES[targetNodeIdx].y };
        positionBearAndBubble(bearPos.x, bearPos.y);
        actor.classList.remove('hopping');
        actor.classList.add('idle');
      }
    }

    bearRAF = requestAnimationFrame(step);
  }

  // Poke Bear Easter Egg (+ Festive Gold & Red Starlight Ring!)
  function pokeBear(clickEvent) {
    PA.sfx.poke();
    const actor = document.getElementById('bear-actor');
    if (actor) {
      const r = actor.getBoundingClientRect();
      const cx = (clickEvent && typeof clickEvent.clientX === 'number') ? clickEvent.clientX : (r.left + r.width / 2);
      const cy = (clickEvent && typeof clickEvent.clientY === 'number') ? clickEvent.clientY : (r.top + r.height / 2);
      PA.burstFestiveStars(cx, cy, 8, true);

      actor.classList.remove('poked');
      void actor.offsetWidth;
      actor.classList.add('poked');
      setTimeout(() => actor.classList.remove('poked'), 460);

      for (let i = 0; i < 2; i++) {
        const heart = document.createElement('img');
        heart.src = PA.getSprite('icHeart', 2);
        heart.className = 'poke-heart px-art';
        heart.style.width = '13px';
        heart.style.setProperty('--hx', `${(i === 0 ? -9 : 9)}px`);
        actor.appendChild(heart);
        setTimeout(() => heart.remove(), 920);
      }
    }
    const line = POKE_LINES[pokeIndex % POKE_LINES.length];
    pokeIndex++;
    setBubbleText(line);
  }

  // ═════════════════════════════════════════════════════════════════════
  // 6. FOLDER-STYLE 8 TABS + SINGLE-SOURCE-OF-TRUTH goToStep(index)
  // ═════════════════════════════════════════════════════════════════════

  function renderFolderTabs() {
    const strip = document.getElementById('chapter-strip');
    if (!strip) return;
    const starTag = PA.imgTag('icStarGold', 2, 'tab-active-star ui-ico', 16);

    strip.innerHTML = STOPS.map((st, idx) => {
      const isSingle = !st.num;
      const isCleared = st.kind === 'spot' && clearedStages.has(st.id);
      return `
        <button type="button"
                class="folder-tab ${isSingle ? 'single' : ''} ${idx === currentStepIndex ? 'active' : ''} ${isCleared ? 'cleared' : ''}"
                data-idx="${idx}">
          ${starTag}
          ${st.num ? `<span class="tab-num">${st.num}</span>` : ''}
          <span class="tab-name">${st.tabName}</span>
        </button>
      `;
    }).join('');

    strip.querySelectorAll('.folder-tab').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        PA.sfx.click();
        goToStep(Number(btn.dataset.idx), { scroll: true });
      });
    });
  }

  function syncFolderTabs() {
    const strip = document.getElementById('chapter-strip');
    if (!strip) return;
    strip.querySelectorAll('.folder-tab').forEach(btn => {
      const idx = Number(btn.dataset.idx);
      const st = STOPS[idx];
      btn.classList.toggle('active', idx === currentStepIndex);
      btn.classList.toggle('cleared', st.kind === 'spot' && clearedStages.has(st.id));
    });
  }

  function scrollToCard(cardId) {
    if (cardId === 'stop-depart') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const card = document.getElementById(cardId);
    const dock = document.getElementById('sticky-dock');
    if (!card) return;
    const dockH = dock ? dock.getBoundingClientRect().height : 258;
    const targetY = Math.max(0, window.scrollY + card.getBoundingClientRect().top - dockH - 6);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  function goToStep(index, opts = { scroll: false }) {
    const safeIdx = Math.max(0, Math.min(STOPS.length - 1, Number(index)));
    const st = STOPS[safeIdx];
    currentStepIndex = safeIdx;

    // 1. Folder Tabs
    syncFolderTabs();

    // 2. Map Pins
    document.querySelectorAll('.map-pin').forEach(pin => {
      pin.classList.toggle('active', Number(pin.dataset.pinIdx) === safeIdx);
    });

    // 3. Active Card Highlight
    document.querySelectorAll('.quest-card').forEach(card => {
      card.classList.toggle('is-active', Number(card.dataset.idx) === safeIdx);
    });

    // 4. Bear Hop + In-Map Floating Bubble
    setBubbleText(st.dialogue);
    hopBearToNode(st.routeNodeIdx);

    // 5. Smooth Scroll (lock scroll-spy during smooth scroll)
    if (opts.scroll) {
      scrollLockUntil = performance.now() + 920;
      scrollToCard(st.id);
    }
  }

  // ═════════════════════════════════════════════════════════════════════
  // 7. CONTENT CARDS (Corner Holly + Ribbon Scroll + Left-Text / Right-Thumb)
  // ═════════════════════════════════════════════════════════════════════

  function buildBus17SvgString() {
    return `
      <svg viewBox="0 0 600 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="220" fill="#fbf2da" />
        <rect x="8" y="8" width="584" height="204" fill="#fffaf0" stroke="#4a220c" stroke-width="4" />
        <rect x="20" y="20" width="560" height="30" fill="#f3d49b" stroke="#4a220c" stroke-width="2" />
        <text x="300" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#4a220c">01 大三巴牌坊 · 17路公交交通指示图</text>

        <rect x="24" y="66" width="114" height="72" fill="#fff3d6" stroke="#c87b3b" stroke-width="2.5" />
        <text x="81" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#8e1f2d">1. 拱北口岸</text>
        <text x="81" y="108" text-anchor="middle" font-size="11" fill="#4a2511">出关后右转</text>
        <text x="81" y="125" text-anchor="middle" font-size="11" fill="#4a2511">找巴士指示牌</text>
        <text x="150" y="108" text-anchor="middle" font-size="18" font-weight="700" fill="#c63646">→</text>

        <rect x="164" y="66" width="124" height="72" fill="#e5f5e8" stroke="#368f4e" stroke-width="2.5" />
        <text x="226" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#246336">2. 下层巴士总站</text>
        <text x="226" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#4a2511">乘【17路公交】</text>
        <text x="226" y="125" text-anchor="middle" font-size="11" fill="#704322">单程 6 MOP</text>
        <text x="301" y="108" text-anchor="middle" font-size="18" font-weight="700" fill="#c63646">→</text>

        <rect x="314" y="66" width="116" height="72" fill="#fff4d0" stroke="#c98624" stroke-width="2.5" />
        <text x="372" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#784208">3. 新胜街下车</text>
        <text x="372" y="108" text-anchor="middle" font-size="11" fill="#4a2511">步行约 4 分钟</text>
        <text x="372" y="125" text-anchor="middle" font-size="11" fill="#4a2511">留意车厢报站</text>
        <text x="442" y="108" text-anchor="middle" font-size="18" font-weight="700" fill="#c63646">→</text>

        <rect x="454" y="66" width="122" height="72" fill="#fde7ec" stroke="#c63646" stroke-width="2.5" />
        <text x="515" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#8e1f2d">4. 大三巴牌坊</text>
        <text x="515" y="108" text-anchor="middle" font-size="11" fill="#4a2511">正面台阶 + 优衣库</text>
        <text x="515" y="125" text-anchor="middle" font-size="11" fill="#4a2511">斜坡拍照机位</text>

        <rect x="24" y="152" width="552" height="44" fill="#fff3c8" stroke="#c98624" stroke-width="2" stroke-dasharray="6 4" />
        <text x="300" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6d3a04">乘车贴士：澳门公交 6 MOP · 支付宝搜【澳门巴士码】直接刷</text>
        <text x="300" y="187" text-anchor="middle" font-size="10.5" fill="#704322">建议过关前提前开通，上车扫码即可丝滑乘车</text>
      </svg>
    `.trim();
  }

  const BUS17_DATA_URL = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(buildBus17SvgString());

  function cardFrameDecorHtml() {
    return `
      <img class="card-holly tl" src="assets/images/holly-corner.svg" alt="" aria-hidden="true" />
      <img class="card-holly tr" src="assets/images/holly-corner.svg" alt="" aria-hidden="true" />
    `;
  }

  function ribbonWingLeft(uid) {
    return `
      <svg class="ribbon-wing left" viewBox="0 0 26 42" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="rwL-${uid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f3c67f"/>
            <stop offset="60%" stop-color="#e1a453"/>
            <stop offset="100%" stop-color="#c98436"/>
          </linearGradient>
        </defs>
        <path d="M24 7 L4 7 C7.2 14.5, 7.2 23.5, 2.8 35.5 C9.5 36.2, 16.5 36.2, 24 35.5 Z"
              fill="url(#rwL-${uid})" stroke="#6b3a1a" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M6.4 9.2 L22 9.2" stroke="#fbe3b2" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>
        <path d="M15.5 30.5 L24 35.5 L24 27.5 Z" fill="#995520"/>
      </svg>
    `.trim();
  }

  function ribbonWingRight(uid) {
    return `
      <svg class="ribbon-wing right" viewBox="0 0 26 42" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="rwR-${uid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f3c67f"/>
            <stop offset="60%" stop-color="#e1a453"/>
            <stop offset="100%" stop-color="#c98436"/>
          </linearGradient>
        </defs>
        <path d="M2 7 L22 7 C18.8 14.5, 18.8 23.5, 23.2 35.5 C16.5 36.2, 9.5 36.2, 2 35.5 Z"
              fill="url(#rwR-${uid})" stroke="#6b3a1a" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M4 9.2 L19.6 9.2" stroke="#fbe3b2" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>
        <path d="M10.5 30.5 L2 35.5 L2 27.5 Z" fill="#995520"/>
      </svg>
    `.trim();
  }

  function renderRibbonHeader(st, isCleared) {
    const isSpot = st.kind === 'spot';
    const starIcon = (isSpot ? (isCleared ? 'icStarGold' : 'icStarDim') : 'icStarGold');
    return `
      <div class="ribbon-wrap" data-focus-idx="${st.id}">
        <div class="ribbon-svg-box">
          ${ribbonWingLeft(st.id)}
          <div class="ribbon-center">
            ${isSpot
              ? `<button type="button" class="ribbon-star-btn" data-quest-star="${st.id}" title="${isCleared ? '取消打卡' : '点击打卡'}">${PA.imgTag(starIcon, 2, 'ui-ico ribbon-star-ico', 18)}</button>`
              : PA.imgTag(starIcon, 2, 'ui-ico ribbon-star-ico', 18)
            }
            <h2 class="ribbon-title">${st.title}</h2>
          </div>
          ${ribbonWingRight(st.id)}
        </div>
      </div>
    `;
  }

  function renderXhsActionLine(item, key) {
    copyRegistry[key] = item.copyText;
    return `
      <div class="action-line">
        <span class="action-label">${item.label}</span>
        <span class="btn-pair">
          <a class="gold-px-btn" href="${item.url}" target="_blank" rel="noopener noreferrer">
            ${PA.imgTag('icBook', 2, 'ui-ico', 14)}<span>${item.btnText}</span>
          </a>
          <button type="button" class="gold-px-btn copy-btn" data-copy-key="${key}" title="复制小红书口令">
            ${PA.imgTag('icCopy', 2, 'ui-ico', 13)}<span>复制</span>
          </button>
        </span>
      </div>
    `;
  }

  function renderDepartCard(st, idx) {
    const packHtml = PACKING_LIST.map(item => {
      const done = checkedPack.has(item.id);
      return `
        <div class="pack-row ${done ? 'checked' : ''}" data-pack-id="${item.id}" role="checkbox" aria-checked="${done}">
          <span class="pack-check-box">${done ? PA.imgTag('icCheck', 2, 'ui-ico', 12) : ''}</span>
          <span>${item.text}</span>
        </div>
      `;
    }).join('');

    const safeSrc = st.outboundImage.src;
    const safeTitle = st.outboundImage.title;

    return `
      <article class="stardew-box quest-card ${idx === currentStepIndex ? 'is-active' : ''}" id="${st.id}" data-idx="${idx}">
        ${cardFrameDecorHtml()}
        ${renderRibbonHeader(st, false)}

        <div class="card-section">
          <div class="sec-heading">${PA.imgTag('icCheck', 2, 'ui-ico', 15)}<span>[出门清单]</span></div>
          <div class="pack-list">${packHtml}</div>
        </div>

        <div class="card-section">
          <div class="fortune-inline-row">
            <span class="fortune-inline-left">
              <img class="px-art" src="assets/pixels/ui_tv.gif" alt="" aria-hidden="true" />
              <span>精灵占卜电视</span>
            </span>
            <button type="button" class="gold-px-btn primary" id="btn-open-fortune">查看今日运势</button>
          </div>
        </div>

        <div class="card-section">
          <div class="split-media-row">
            <div class="split-left">
              <div class="sec-heading">${PA.imgTag('icBus', 2, 'ui-ico', 17)}<span>[去程与过关]</span></div>
              <ul class="sec-list">
                <li class="sec-bullet"><strong>去程大巴：</strong>${st.busOutbound}</li>
                <li class="sec-bullet"><strong>过关提示：</strong>${st.borderTip}</li>
              </ul>
            </div>
            <div class="split-right">
              <div class="side-thumb-box" data-lb-src="${safeSrc}" data-lb-title="${safeTitle}">
                <img src="${safeSrc}" alt="${safeTitle}" />
              </div>
              <button type="button" class="side-zoom-btn" data-lb-src="${safeSrc}" data-lb-title="${safeTitle}">
                ${PA.imgTag('icZoom', 2, 'ui-ico', 13)}<span>点击放大</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderSpotCard(st, idx) {
    const isCleared = clearedStages.has(st.id);

    const trafficBullets = (st.traffic.lines || []).map(l => `<li class="sec-bullet">${l}</li>`).join('');
    const amapHtml = (st.traffic.amapButtons && st.traffic.amapButtons.length)
      ? `<div class="action-line"><span class="btn-pair">${st.traffic.amapButtons.map(t => `
          <a class="gold-px-btn" href="${amapMarkerUrl(t)}" target="_blank" rel="noopener noreferrer">
            ${PA.imgTag('icPin', 2, 'ui-ico', 13)}<span>${t.label}</span>
          </a>
        `).join('')}</span></div>`
      : '';

    const trafficSectionHtml = st.traffic.bus17Diagram
      ? `
        <div class="card-section">
          <div class="split-media-row">
            <div class="split-left">
              <div class="sec-heading">${PA.imgTag('icBus', 2, 'ui-ico', 17)}<span>[交通]</span></div>
              <ul class="sec-list">${trafficBullets}</ul>
              ${amapHtml}
            </div>
            <div class="split-right">
              <div class="side-thumb-box" data-lb-src="${BUS17_DATA_URL}" data-lb-title="01 大三巴牌坊 · 17路公交交通指示图">
                ${buildBus17SvgString()}
              </div>
              <button type="button" class="side-zoom-btn" data-lb-src="${BUS17_DATA_URL}" data-lb-title="01 大三巴牌坊 · 17路公交交通指示图">
                ${PA.imgTag('icZoom', 2, 'ui-ico', 13)}<span>点击放大</span>
              </button>
            </div>
          </div>
        </div>
      `
      : `
        <div class="card-section">
          <div class="sec-heading">${PA.imgTag('icBus', 2, 'ui-ico', 17)}<span>[交通]</span></div>
          <ul class="sec-list">${trafficBullets}</ul>
          ${amapHtml}
        </div>
      `;

    const checkinBullets = (st.checkin.lines || []).map(item => {
      if (typeof item === 'object' && item.highlight) return `<li class="sec-bullet">${item.html}</li>`;
      return `<li class="sec-bullet">${item}</li>`;
    }).join('');
    const checkinXhs = (st.checkin.xhsLinks || []).map((x, xi) => renderXhsActionLine(x, `${st.id}-cx-${xi}`)).join('');

    return `
      <article class="stardew-box quest-card ${idx === currentStepIndex ? 'is-active' : ''}" id="${st.id}" data-idx="${idx}">
        ${cardFrameDecorHtml()}
        ${renderRibbonHeader(st, isCleared)}

        ${trafficSectionHtml}

        <div class="card-section">
          <div class="sec-heading">${PA.imgTag('icCam', 2, 'ui-ico', 17)}<span>[打卡]</span></div>
          ${checkinBullets ? `<ul class="sec-list">${checkinBullets}</ul>` : ''}
          ${checkinXhs}
        </div>

        <div class="card-stamp-wrap">
          <button type="button" class="stamp-clear-btn ${isCleared ? 'done' : ''}" data-clear-id="${st.id}">
            ${PA.imgTag('icStarGold', 2, 'ui-ico', 16)}
            <span>${isCleared ? '本关已通关（点击取消）' : '完成本关打卡'}</span>
          </button>
        </div>
      </article>
    `;
  }

  function renderReturnCard(st, idx) {
    const amapHtml = (st.amapButtons && st.amapButtons.length)
      ? `<div class="action-line"><span class="btn-pair">${st.amapButtons.map(t => `
          <a class="gold-px-btn" href="${amapMarkerUrl(t)}" target="_blank" rel="noopener noreferrer">
            ${PA.imgTag('icPin', 2, 'ui-ico', 13)}<span>${t.label}</span>
          </a>
        `).join('')}</span></div>`
      : '';

    const thumbs = st.extraImages.map(im => `
      <div class="return-thumb-item">
        <div class="side-thumb-box" data-lb-src="${im.src}" data-lb-title="${im.title}">
          <img src="${im.src}" alt="${im.title}" />
        </div>
        <button type="button" class="side-zoom-btn" data-lb-src="${im.src}" data-lb-title="${im.title}">
          ${PA.imgTag('icZoom', 2, 'ui-ico', 13)}<span>点击放大</span>
        </button>
        <div class="return-thumb-caption">${im.title}</div>
      </div>
    `).join('');

    return `
      <article class="stardew-box quest-card ${idx === currentStepIndex ? 'is-active' : ''}" id="${st.id}" data-idx="${idx}">
        ${cardFrameDecorHtml()}
        ${renderRibbonHeader(st, false)}

        <div class="card-section">
          <div class="sec-heading">${PA.imgTag('icBus', 2, 'ui-ico', 17)}<span>[返程交通]</span></div>
          <ul class="sec-list">
            <li class="sec-bullet"><strong>前往口岸：</strong>${st.toBorder}</li>
            <li class="sec-bullet"><strong>返程大巴：</strong>${st.busReturn}</li>
          </ul>
          ${amapHtml}
          <div class="return-thumbs-row">${thumbs}</div>
        </div>
      </article>
    `;
  }

  function renderItinerary() {
    const list = document.getElementById('itinerary-list');
    if (!list) return;

    list.innerHTML = STOPS.map((st, idx) => {
      if (st.kind === 'depart') return renderDepartCard(st, idx);
      if (st.kind === 'return') return renderReturnCard(st, idx);
      return renderSpotCard(st, idx);
    }).join('');

    bindCardEvents();
  }

  function bindCardEvents() {
    const list = document.getElementById('itinerary-list');
    if (!list) return;

    // 1. Packing List Checkboxes
    list.querySelectorAll('[data-pack-id]').forEach(row => {
      row.addEventListener('click', () => {
        const id = row.dataset.packId;
        const wasAllDone = checkedPack.size === PACKING_LIST.length;
        if (checkedPack.has(id)) checkedPack.delete(id);
        else checkedPack.add(id);
        saveSet(PACK_KEY, checkedPack);

        const done = checkedPack.has(id);
        row.classList.toggle('checked', done);
        row.setAttribute('aria-checked', String(done));
        const box = row.querySelector('.pack-check-box');
        if (box) box.innerHTML = done ? PA.imgTag('icCheck', 2, 'ui-ico', 12) : '';

        if (!wasAllDone && checkedPack.size === PACKING_LIST.length) {
          PA.sfx.clear();
          showToast('「行囊准备完毕！已解锁副本入口：拱北口岸」');
        } else {
          PA.sfx.tick();
        }
      });
    });

    // 2. Fortune TV Button
    const tvBtn = document.getElementById('btn-open-fortune');
    if (tvBtn) {
      tvBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openFortuneModal();
      });
    }

    // 3. Stage Clear Toggle (Bottom Warm-Gold Button + Ribbon Star Icon)
    function toggleStageClear(id) {
      const st = STOPS.find(s => s.id === id);
      if (!st) return;

      const nowCleared = !clearedStages.has(id);
      if (nowCleared) clearedStages.add(id);
      else clearedStages.delete(id);
      saveSet(CLEAR_KEY, clearedStages);

      const stampBtn = list.querySelector(`[data-clear-id="${id}"]`);
      if (stampBtn) {
        stampBtn.classList.toggle('done', nowCleared);
        const span = stampBtn.querySelector('span');
        if (span) span.textContent = nowCleared ? '本关已通关（点击取消）' : '完成本关打卡';
      }

      const starBtn = list.querySelector(`[data-quest-star="${id}"]`);
      if (starBtn) {
        starBtn.innerHTML = PA.imgTag(nowCleared ? 'icStarGold' : 'icStarDim', 2, 'ui-ico ribbon-star-ico', 18);
        starBtn.title = nowCleared ? '取消打卡' : '点击打卡';
      }

      renderMapPins();
      syncFolderTabs();
      updateHudStats(nowCleared && !!st.isHealStage);

      if (nowCleared) {
        if (st.isHealStage) PA.sfx.heal();
        else PA.sfx.clear();
        showToast(st.lootMsg);

        const doneCount = STOPS.filter(s => s.kind === 'spot' && clearedStages.has(s.id)).length;
        if (doneCount === 6) {
          setTimeout(openVictoryModal, 620);
        }
      } else {
        PA.sfx.click();
      }
    }

    list.querySelectorAll('[data-clear-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleStageClear(btn.dataset.clearId);
      });
    });

    list.querySelectorAll('[data-quest-star]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleStageClear(btn.dataset.questStar);
      });
    });

    // 4. Lightbox Triggers (Thumbnail + Zoom Button)
    list.querySelectorAll('[data-lb-src]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        PA.sfx.click();
        openLightbox(el.getAttribute('data-lb-src'), el.getAttribute('data-lb-title'));
      });
    });

    // 5. Copy Code Buttons
    list.querySelectorAll('[data-copy-key]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const text = copyRegistry[btn.dataset.copyKey];
        if (text) copyText(text);
      });
    });

    // 6. Click Ribbon Title -> Sync Map to This Card
    list.querySelectorAll('.ribbon-wrap').forEach(wrap => {
      wrap.addEventListener('click', () => {
        const card = wrap.closest('.quest-card');
        if (!card) return;
        PA.sfx.click();
        goToStep(Number(card.dataset.idx), { scroll: false });
      });
    });
  }

  // ═════════════════════════════════════════════════════════════════════
  // 8. MODALS (Fortune TV + 6/6 Victory Certificate + Pinch-Zoom Lightbox)
  // ═════════════════════════════════════════════════════════════════════

  let lastFortuneIdx = -1;
  function pickFortune() {
    let idx = Math.floor(Math.random() * FORTUNES.length);
    if (idx === lastFortuneIdx) idx = (idx + 1) % FORTUNES.length;
    lastFortuneIdx = idx;
    document.getElementById('fortune-text').textContent = FORTUNES[idx];
  }

  function openFortuneModal() {
    PA.sfx.tv();
    pickFortune();
    const m = document.getElementById('fortune-modal');
    m.classList.add('show');
    m.setAttribute('aria-hidden', 'false');
  }

  function closeFortuneModal() {
    PA.sfx.click();
    const m = document.getElementById('fortune-modal');
    m.classList.remove('show');
    m.setAttribute('aria-hidden', 'true');
  }

  function openVictoryModal() {
    PA.sfx.victory();
    const ul = document.getElementById('victory-loot-list');
    if (ul) {
      ul.innerHTML = STOPS.filter(s => s.kind === 'spot').map(s =>
        `<li>${PA.imgTag('icStarGold', 2, 'ui-ico', 14)}<span>${s.lootShort}</span></li>`
      ).join('');
    }
    const m = document.getElementById('victory-modal');
    m.classList.add('show');
    m.setAttribute('aria-hidden', 'false');
  }

  function closeVictoryModal() {
    PA.sfx.click();
    const m = document.getElementById('victory-modal');
    m.classList.remove('show');
    m.setAttribute('aria-hidden', 'true');
  }

  // Fullscreen HD Pinch-Zoom Lightbox
  const lbOverlay = document.getElementById('lb-overlay');
  const lbStage = document.getElementById('lb-stage');
  const lbImg = document.getElementById('lb-img');
  const lbTitle = document.getElementById('lb-title');
  const lbPctInfo = document.getElementById('lb-pct-info');
  const lbOpenRaw = document.getElementById('lb-open-raw');
  const lb = { scale: 1, minScale: 0.5, maxScale: 6, x: 0, y: 0, natW: 0, natH: 0, dragging: false, startX: 0, startY: 0, lastX: 0, lastY: 0, pinchDist: 0, pinchScale: 1, lastTap: 0 };

  function lbApply() {
    lbImg.style.transform = `translate3d(${lb.x}px, ${lb.y}px, 0) scale(${lb.scale})`;
    lbPctInfo.textContent = `${Math.round(lb.scale * 100)}% · 双指缩放 / 单指拖拽查看细节`;
  }

  function lbFit() {
    if (!lb.natW || !lb.natH) return;
    const sw = Math.max(200, lbStage.clientWidth - 20);
    const sh = Math.max(200, lbStage.clientHeight - 20);
    const fit = Math.min(sw / lb.natW, sh / lb.natH, 1);
    lb.scale = fit;
    lb.minScale = Math.min(fit * 0.7, 0.5);
    lb.maxScale = Math.max(fit * 6, 4.5);
    lb.x = 0;
    lb.y = 0;
    lbApply();
  }

  function lbZoomBy(factor) {
    lb.scale = Math.max(lb.minScale, Math.min(lb.maxScale, lb.scale * factor));
    lbApply();
  }

  function openLightbox(src, title) {
    lbTitle.textContent = title || '高清原图';
    lbOpenRaw.href = src;
    lbOverlay.classList.add('show');
    lbOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    lbImg.onload = () => {
      lb.natW = lbImg.naturalWidth || 800;
      lb.natH = lbImg.naturalHeight || 600;
      lbFit();
    };
    lbImg.src = src;
    if (lbImg.complete && lbImg.naturalWidth) {
      lb.natW = lbImg.naturalWidth;
      lb.natH = lbImg.naturalHeight;
      lbFit();
    }
  }

  function closeLightbox() {
    lbOverlay.classList.remove('show');
    lbOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function initLightboxEvents() {
    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('lb-zoom-in').addEventListener('click', () => lbZoomBy(1.32));
    document.getElementById('lb-zoom-out').addEventListener('click', () => lbZoomBy(0.76));
    document.getElementById('lb-fit').addEventListener('click', lbFit);

    lbStage.addEventListener('wheel', (e) => {
      e.preventDefault();
      lbZoomBy(e.deltaY < 0 ? 1.15 : 0.87);
    }, { passive: false });

    lbStage.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      lb.dragging = true;
      lbStage.classList.add('dragging');
      lb.startX = e.clientX; lb.startY = e.clientY;
      lb.lastX = lb.x; lb.lastY = lb.y;
    });
    window.addEventListener('mousemove', (e) => {
      if (!lb.dragging) return;
      lb.x = lb.lastX + (e.clientX - lb.startX);
      lb.y = lb.lastY + (e.clientY - lb.startY);
      lbApply();
    });
    window.addEventListener('mouseup', () => {
      lb.dragging = false;
      lbStage.classList.remove('dragging');
    });

    lbStage.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        const now = Date.now();
        if (now - lb.lastTap < 280) {
          lbZoomBy(lb.scale > lb.minScale * 2 ? 0.55 : 1.9);
          lb.lastTap = 0;
          return;
        }
        lb.lastTap = now;
        lb.dragging = true;
        lb.startX = e.touches[0].clientX;
        lb.startY = e.touches[0].clientY;
        lb.lastX = lb.x; lb.lastY = lb.y;
      } else if (e.touches.length === 2) {
        lb.dragging = false;
        lb.pinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        lb.pinchScale = lb.scale;
      }
    }, { passive: true });

    lbStage.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (e.touches.length === 1 && lb.dragging) {
        lb.x = lb.lastX + (e.touches[0].clientX - lb.startX);
        lb.y = lb.lastY + (e.touches[0].clientY - lb.startY);
        lbApply();
      } else if (e.touches.length === 2 && lb.pinchDist > 0) {
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        lb.scale = Math.max(lb.minScale, Math.min(lb.maxScale, lb.pinchScale * (d / lb.pinchDist)));
        lbApply();
      }
    }, { passive: false });

    lbStage.addEventListener('touchend', () => { lb.dragging = false; lb.pinchDist = 0; });
    lbStage.addEventListener('click', (e) => { if (e.target === lbStage) closeLightbox(); });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (lbOverlay.classList.contains('show')) closeLightbox();
        closeFortuneModal();
        closeVictoryModal();
      }
    });
  }

  // ═════════════════════════════════════════════════════════════════════
  // 9. SCROLL-SPY SYNC (Manual Scroll <-> Map Bear & Folder Tabs)
  // ═════════════════════════════════════════════════════════════════════

  function initScrollSpy() {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (performance.now() < scrollLockUntil) return;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (performance.now() < scrollLockUntil) return;
        const dock = document.getElementById('sticky-dock');
        const focusLine = (dock ? dock.getBoundingClientRect().bottom : 258) + 64;
        const cards = Array.from(document.querySelectorAll('.quest-card'));
        let bestIdx = currentStepIndex;
        let bestDist = Infinity;

        if (window.scrollY < 24) {
          bestIdx = 0;
        } else {
          cards.forEach((c, idx) => {
            const rect = c.getBoundingClientRect();
            const d = Math.abs(rect.top - focusLine);
            if (rect.top <= focusLine + 90 && d < bestDist) {
              bestDist = d;
              bestIdx = idx;
            }
          });
        }

        if (bestIdx !== currentStepIndex) {
          goToStep(bestIdx, { scroll: false });
        }
      });
    }, { passive: true });
  }

  // ═════════════════════════════════════════════════════════════════════
  // 10. BOOTSTRAP
  // ═════════════════════════════════════════════════════════════════════

  function initApp() {
    PA.initStarlightClickEffect();
    setupSplash();
    fetchMacauWeather();

    // Inject Smooth Illustrated UI Icons into HUD, Map Overview & Pixel Stardrop into Victory Modal
    document.getElementById('hud-globe-ico').innerHTML = PA.imgTag('icEarthHat', 2, 'ui-ico', 24);
    document.getElementById('hud-weather-ico').innerHTML = PA.imgTag('icSun', 2, 'ui-ico', 14);
    document.getElementById('sfx-ico').innerHTML = PA.imgTag('icSpeakerOff', 2, 'ui-ico', 14);
    document.getElementById('map-overview-ico').innerHTML = PA.imgTag('icZoom', 2, 'ui-ico', 12);
    document.getElementById('victory-stardrop-ico').innerHTML = PA.imgTag('icStardrop', 2, 'px-ico', 34);

    // Overview Map Button (🔍 全景 -> Fullscreen Pinch-Zoom HD Annotated Route Overview Map)
    const overviewBtn = document.getElementById('btn-map-overview');
    if (overviewBtn) {
      overviewBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        PA.sfx.click();
        openLightbox('assets/images/route-map.jpg?v=2', '澳门一日游全景路线图 · 双指缩放查看详情');
      });
    }

    renderFolderTabs();
    renderItinerary();
    renderMapPins();
    renderMapSparkles();
    updateHudStats(false);
    setBubbleText(STOPS[0].dialogue);
    positionBearAndBubble(bearPos.x, bearPos.y);

    // 8-Bit Sound Toggle (Muted by Default)
    const sfxBtn = document.getElementById('btn-sfx-toggle');
    sfxBtn.addEventListener('click', () => {
      PA.sfx.enabled = !PA.sfx.enabled;
      sfxBtn.classList.toggle('on', PA.sfx.enabled);
      sfxBtn.setAttribute('aria-pressed', String(PA.sfx.enabled));
      document.getElementById('sfx-ico').innerHTML = PA.imgTag(PA.sfx.enabled ? 'icSpeakerOn' : 'icSpeakerOff', 2, 'ui-ico', 14);
      if (PA.sfx.enabled) PA.sfx.tick();
    });

    // HUD Inline Progress Button
    document.getElementById('hud-progress-btn').addEventListener('click', () => {
      const doneCount = STOPS.filter(s => s.kind === 'spot' && clearedStages.has(s.id)).length;
      if (doneCount === 6) {
        openVictoryModal();
      } else {
        PA.sfx.click();
        showToast(`当前已通关 ${doneCount}/6 个景点，全通关解锁【每日副本结算单】！`);
      }
    });

    // Bear Poke Easter Egg
    document.getElementById('bear-actor').addEventListener('click', (e) => {
      e.stopPropagation();
      pokeBear(e);
    });

    // Fortune & Victory Modal Controls
    document.getElementById('btn-fortune-reroll').addEventListener('click', () => { PA.sfx.tv(); pickFortune(); });
    document.getElementById('btn-fortune-close').addEventListener('click', closeFortuneModal);
    document.getElementById('fortune-modal').addEventListener('click', (e) => { if (e.target.id === 'fortune-modal') closeFortuneModal(); });

    document.getElementById('btn-victory-close').addEventListener('click', closeVictoryModal);
    document.getElementById('victory-modal').addEventListener('click', (e) => { if (e.target.id === 'victory-modal') closeVictoryModal(); });

    initLightboxEvents();
    initScrollSpy();

    window.addEventListener('resize', () => {
      positionBearAndBubble(bearPos.x, bearPos.y);
      if (lbOverlay.classList.contains('show')) lbFit();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
