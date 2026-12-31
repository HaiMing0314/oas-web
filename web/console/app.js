(() => {
  'use strict';

  // 更合理的中文分类与高频顺序
  const CURATED_GROUPS = [
    { key: 'core', title: '核心设置', icon: '⚡', tasks: ['Script', 'Restart', 'GlobalGame'] },
    { key: 'soul', title: '御魂副本', icon: '🔥', tasks: ['Orochi', 'EternitySea', 'FallenSun', 'Sougenbi'] },
    { key: 'daily', title: '日常与突破', icon: '📅', tasks: [
      'RealmRaid', 'DailyTrifles', 'WantedQuests', 'DemonEncounter', 'AreaBoss',
      'TalismanPass', 'Pets', 'SoulsTidy', 'Delegation', 'GoldYoukai',
      'ExperienceYoukai', 'Nian', 'Tako', 'AutoCheckinBigGod'
    ]},
    { key: 'guild', title: '阴阳寮', icon: '🏯', tasks: [
      'KekkaiUtilize', 'KekkaiActivation', 'RyouToppa', 'Dokan', 'CollectiveMissions',
      'Hunt', 'AbyssShadows', 'GuildBanquet', 'DemonRetreat', 'GuildActivityMonitor'
    ]},
    { key: 'grind', title: '专项玩法', icon: '⚔️', tasks: [
      'Exploration', 'BondlingFairyland', 'EvoZone', 'GoryouRealm', 'SixRealms',
      'OtherWorldTwilight', 'Hyakkiyakou', 'HeroTest', 'FindJade', 'MemoryScrolls'
    ]},
    { key: 'weekly', title: '每周玩法', icon: '🗓️', tasks: [
      'TrueOrochi', 'Secret', 'RichMan', 'WeeklyTrifles', 'MysteryShop', 'Duel'
    ]},
    { key: 'activity', title: '限时活动', icon: '🎉', tasks: [
      'ActivityShikigami', 'MetaDemon', 'FrogBoss', 'FloatParade',
      'Quiz', 'KittyShop', 'DyeTrials', 'BudokaiTournament'
    ]},
  ];

  // 中文兜底映射（包含枚举、层数预设、常见新增字段）
  const EXTRA_ZH = {
    Script: '脚本设置', Restart: '重启与登录', GlobalGame: '全局游戏设置',
    Orochi: '八岐大蛇', EternitySea: '永生之海', FallenSun: '日轮之陨', Sougenbi: '业原火',
    RealmRaid: '个人突破', DailyTrifles: '每日琐事', WantedQuests: '悬赏封印',
    DemonEncounter: '逢魔之时', AreaBoss: '地狱鬼王', TalismanPass: '花合战',
    Pets: '小猫咪', SoulsTidy: '御魂整理', Delegation: '式神委派',
    GoldYoukai: '金币妖怪', ExperienceYoukai: '经验妖怪', Nian: '年兽',
    Tako: '石距', AutoCheckinBigGod: '大神签到',
    KekkaiUtilize: '结界蹭卡', KekkaiActivation: '结界上卡', RyouToppa: '寮突破',
    Dokan: '道馆', CollectiveMissions: '集体任务', Hunt: '狩猎战',
    AbyssShadows: '狭间暗域（寮）', GuildBanquet: '寮宴会', DemonRetreat: '首领退治',
    GuildActivityMonitor: '寮活跃监控',
    Exploration: '探索', BondlingFairyland: '契灵', EvoZone: '觉醒副本',
    GoryouRealm: '御灵', SixRealms: '六道之门', OtherWorldTwilight: '狭间暗域',
    Hyakkiyakou: '百鬼夜行', HeroTest: '英杰试炼', FindJade: '悬赏寻玉', MemoryScrolls: '绘卷',
    TrueOrochi: '真八岐大蛇', Secret: '秘闻副本', RichMan: '每周富翁',
    WeeklyTrifles: '每周琐事', MysteryShop: '神秘商店', Duel: '斗技',
    ActivityShikigami: '限时爬塔', MetaDemon: '超鬼王', FrogBoss: '蛙老板',
    FloatParade: '花车巡游', Quiz: '智力答题', KittyShop: '小猫咪商店',
    DyeTrials: '染墨试炼', BudokaiTournament: '对弈竞猜',

    // 常见分组
    scheduler: '调度器', anti_ban: '防风控作息', desktop: '桌面客户端',
    device: '模拟器与设备', error: '异常处理', optimization: '性能与调度优化',
    invite_config: '组队邀请', general_battle_config: '通用战斗',
    battle_config: '战斗设置', switch_soul: '御魂预设切换',
    switch_soul_config: '御魂预设切换',
    switch_soul_config_1: '御魂预设切换（阵容 1）',
    switch_soul_config_2: '御魂预设切换（阵容 2）',
    bondling_switch_soul: '契灵御魂切换',

    // 层数与预设
    ten_switch: '十层（拾层）御魂预设',
    eleven_switch: '十一层（悲鸣）御魂预设',
    twelve_switch: '十二层（神罚）御魂预设',
    thirteen_switch: '十三层（虚无）御魂预设',
    switch_group_team: '御魂预设分组（组,队）',
    auto_switch_soul: '按层数自动切换御魂',
    pre_battle_preset_enable: '战前切换队伍预设（含御魂）',
    preset_enable: '准备阶段切换预设队伍（仅换式神）',
    preset_group: '第 X 个预设组（战前/准备共用）',
    preset_team: '第 X 个预设队伍（战前/准备共用）',

    // 性能与调度优化缺失翻译
    queue_mode: '队列模式',
    queue_idle_threshold: '队列空闲阈值',
    // 枚举值
    leader: '队长', member: '队员', alone: '单刷', wild: '野队',
    one: '1 人', two: '2 人', three: '3 人',
    auto_find: '自动寻找', recent_friend: '最近好友', different_server: '跨区',
    green_left1: '左一', green_left2: '左二', green_left3: '左三',
    green_left4: '左四', green_left5: '左五', green_main: '主阴阳师',
    choose: '按位置', name: '按式神名',
    default: '默认', auto: '自动', manual: '手动', random: '随机',
    normal: '普通', hard: '困难', fast: '快速', slow: '慢速',
    win: '胜利', lose: '失败', Continue: '继续', Exit: '退出', Refresh: '刷新', Filter: '筛选',
    fish: '寄养鱼', MATERIAL: '素材',
    frog_always_blue: '固定压蓝方', frog_always_red: '固定压红方',
    frog_bilibili: '跟随 B 站', frog_dashen: '跟随大神', frog_majority: '跟随多数派',
    'com.netease.onmyoji': '官服',
    'com.netease.onmyoji.bili': 'B 服',
    'com.netease.onmyoji.huawei': '华为服',
    'com.netease.onmyoji.mi': '小米服',
    'com.netease.onmyoji.wyzymnqsd_cps': '网易模拟器专版',
    'com.netease.onmyoji.mumumnqmacos_cps': 'MuMu macOS 专版',

    '不': '否',
    // 逢魔/契灵/活动补齐
    demon_shinkirou_enable: '蜃气楼',
    demon_tsuchigumo_enable: '土蜘蛛',
    demon_namazu_enable: '地震鲶',
    demon_gashadokuro_enable: '荒骷髅',
    demon_oboroguruma_enable: '胧车',
    demon_nightly_aramitama_enable: '夜荒魂',
    best_demon_shinkirou_enable: '极·蜃气楼',
    best_demon_tsuchigumo_enable: '极·土蜘蛛',
    best_demon_namazu_enable: '极·地震鲶',
    best_demon_gashadokuro_enable: '极·荒骷髅',
    bondling_search_enable: '启用契灵搜寻',
    bondling_2_1_switch: '契灵预设 2-1',
    bondling_2_2_switch: '契灵预设 2-2',
    bondling_2_3_switch: '契灵预设 2-3',
    bondling_2_4_switch: '契灵预设 2-4',
    card_not_found_count: '未找到结界卡重试次数',
    card_type: '结界卡类型',
    check_enable: '启用检查',
    detection_interval: '检测间隔',
    double_scrolls: '双倍绘卷',
    enable_greed: '启用贪吃鬼',
    enable_maneki: '启用招财猫',
    error_repeated: '重复异常上限',
    layer_limit: '层数上限',
    limit_num: '次数上限',
    min_fish_num: '最低鱼数量',
  };

  const state = {
    i18n: {},
    instances: [],
    currentInstance: '',
    menuTasks: [],
    currentView: 'overview',
    currentTask: '',
    currentTaskData: null,
    schedule: { running: {}, pending: [], waiting: [] },
    scriptState: 0,
    ws: null,
    wsTimer: null,
    logs: [],
    playlists: [],
    playlistStatus: null,
    playlistSupported: true,
    profilesStore: {},
    profilesSupported: false,
    apiBase: '', // 空字符串表示同源挂载模式；独立 serve.py 模式下自动发现 OAS 后端地址
    collapsedNav: new Set(JSON.parse(localStorage.getItem('oas_collapsed_groups') || '[]')),
    expandedCards: new Set(), // 当前任务展开的折叠分组
    allExpanded: false,
  };

  const $ = (id) => document.getElementById(id);

  function toSnake(str) {
    return String(str || '')
      .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
      .replace(/[\s-]+/g, '_')
      .toLowerCase();
  }

  function t(key, fallback) {
    if (!key) return fallback || '';
    if (EXTRA_ZH[key]) return EXTRA_ZH[key];
    if (state.i18n[key]) return state.i18n[key];
    const snake = toSnake(key);
    if (EXTRA_ZH[snake]) return EXTRA_ZH[snake];
    if (state.i18n[snake]) return state.i18n[snake];
    return fallback || key;
  }

  function toast(msg, kind = 'ok') {
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.textContent = msg;
    $('toastContainer').appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  async function discoverApiBase() {
    // 独立模式（serve.py）下读取 /__oas_web_config 获取目标 OAS 后端地址；同源挂载模式忽略
    try {
      const resp = await fetch('/__oas_web_config', { cache: 'no-store' });
      if (!resp.ok) return;
      const cfg = await resp.json();
      if (cfg && cfg.standalone && cfg.api_base) {
        state.apiBase = String(cfg.api_base).replace(/\/+$/, '');
      }
      if (cfg && cfg.profiles_supported) {
        state.profilesSupported = true;
      }
    } catch (_) {}
  }

  function wsUrlFor(name) {
    if (state.apiBase) {
      const u = new URL(state.apiBase);
      const wsProto = u.protocol === 'https:' ? 'wss:' : 'ws:';
      return `${wsProto}//${u.host}/ws/${encodeURIComponent(name)}`;
    }
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    return `${proto}//${location.host}/ws/${encodeURIComponent(name)}`;
  }

  async function api(path, options = {}) {
    const res = await fetch(`${state.apiBase}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    if (!res.ok) {
      let detail = `${res.status} ${res.statusText}`;
      try {
        const j = await res.json();
        detail = j.detail?.message || j.detail || detail;
      } catch (_) {}
      throw new Error(detail);
    }
    const ct = res.headers.get('content-type') || '';
    return ct.includes('application/json') ? res.json() : res.text();
  }

  function isImmediateSentinel(dtStr) {
    return !!dtStr && String(dtStr).startsWith('2023-01-01');
  }

  function formatNextRun(dtStr) {
    if (!dtStr) return '未设置';
    if (isImmediateSentinel(dtStr)) return '立即执行';
    return String(dtStr).replace('T', ' ').slice(0, 19);
  }

  function formatDeltaHuman(str) {
    const m = String(str || '').trim().match(/^(\d+)\s+(\d{2}):(\d{2}):(\d{2})$/);
    if (!m) return '';
    const d = Number(m[1]), h = Number(m[2]), min = Number(m[3]), s = Number(m[4]);
    const parts = [];
    if (d) parts.push(`${d}天`);
    if (h) parts.push(`${h}时`);
    if (min) parts.push(`${min}分`);
    if (s || !parts.length) parts.push(`${s}秒`);
    return parts.join('');
  }

  function nowDateTimeStr() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  }

  function getEnabledTaskSet() {
    const s = state.schedule || {};
    const out = new Set();
    if (s.running && s.running.name) out.add(s.running.name);
    (s.pending || []).forEach((it) => out.add(it.name || it));
    (s.waiting || []).forEach((it) => out.add(it.name || it));
    return out;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // Help popover
  let activeHelpBtn = null;
  function hidePopover() {
    $('helpPopover').style.display = 'none';
    activeHelpBtn = null;
  }
  function showPopover(btn, text) {
    const pop = $('helpPopover');
    if (activeHelpBtn === btn && pop.style.display === 'block') {
      hidePopover();
      return;
    }
    pop.textContent = text;
    pop.style.display = 'block';
    const rect = btn.getBoundingClientRect();
    const popW = Math.min(300, pop.offsetWidth || 260);
    let left = rect.left + rect.width / 2 - popW / 2;
    left = Math.max(12, Math.min(window.innerWidth - popW - 12, left));
    let top = rect.bottom + 8;
    if (top + 120 > window.innerHeight) {
      top = Math.max(12, rect.top - pop.offsetHeight - 8);
    }
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
    activeHelpBtn = btn;
  }
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.help-btn') && !e.target.closest('.help-popover')) hidePopover();
  });

  // Modal
  function openModal({ title, bodyEl, confirmText = '确定', onConfirm }) {
    $('modalTitle').textContent = title;
    const body = $('modalBody');
    body.innerHTML = '';
    body.appendChild(bodyEl);
    $('modalConfirm').textContent = confirmText;
    $('modalBackdrop').style.display = 'grid';

    const cleanup = () => {
      $('modalBackdrop').style.display = 'none';
      $('modalConfirm').onclick = null;
      $('modalCancel').onclick = null;
      $('modalClose').onclick = null;
    };
    $('modalCancel').onclick = cleanup;
    $('modalClose').onclick = cleanup;
    $('modalConfirm').onclick = async () => {
      try {
        const ok = await onConfirm();
        if (ok !== false) cleanup();
      } catch (e) {
        toast(e.message, 'err');
      }
    };
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('oas_theme', theme);
    $('btnTheme').textContent = theme === 'light' ? '🌙' : '☀️';
  }

  // i18n
  async function loadI18n() {
    let base = {};
    try {
      const r = await fetch('/console/static/i18n_zh.json', { cache: 'no-store' });
      if (r.ok) base = await r.json();
    } catch (_) {}
    let extra = {};
    try {
      const resp = await api('/home/additional_translate');
      extra = (resp && resp['zh-CN']) || {};
    } catch (_) {}
    state.i18n = { ...base, ...extra };
  }

  // Menu & Sidebar
  async function loadMenu() {
    const menu = await api('/script_menu');
    const allTasks = new Set();
    Object.entries(menu || {}).forEach(([k, arr]) => {
      if (k === 'Overview' || !Array.isArray(arr)) return;
      arr.forEach((tk) => allTasks.add(tk));
    });
    state.menuTasks = Array.from(allTasks);
    renderNav();
  }

  function renderNav() {
    const query = ($('taskSearch').value || '').trim().toLowerCase();
    const nav = $('navTree');
    nav.innerHTML = '';

    const ovBtn = document.createElement('button');
    ovBtn.className = `nav-item${state.currentView === 'overview' ? ' active' : ''}`;
    ovBtn.innerHTML = `<span class="nav-icon">🏠</span><span class="nav-label">运行总览</span>`;
    ovBtn.onclick = () => switchView('overview');
    nav.appendChild(ovBtn);

    const plBtn = document.createElement('button');
    plBtn.className = `nav-item${state.currentView === 'playlists' ? ' active' : ''}`;
    const plRunning = state.playlistStatus && state.playlistStatus.running;
    const plDot = plRunning ? '<span class="task-dot running" title="任务串执行中"></span>' : '';
    plBtn.innerHTML = `<span class="nav-icon">📋</span><span class="nav-label">任务串</span>${plDot}`;
    plBtn.onclick = () => switchView('playlists');
    nav.appendChild(plBtn);

    const profBtn = document.createElement('button');
    profBtn.className = `nav-item${state.currentView === 'profiles' ? ' active' : ''}`;
    const activeProf = getActiveProfile();
    const profTag = activeProf ? `<span class="count-pill" title="当前方案：${escapeHtml(activeProf.name)}">${escapeHtml(activeProf.name.slice(0, 4))}</span>` : '';
    profBtn.innerHTML = `<span class="nav-icon">📅</span><span class="nav-label">每日方案</span>${profTag}`;
    profBtn.onclick = () => switchView('profiles');
    nav.appendChild(profBtn);

    const used = new Set();
    const groups = CURATED_GROUPS.map((g) => ({
      ...g,
      tasks: g.tasks.filter((tk) => state.menuTasks.includes(tk)),
    })).filter((g) => g.tasks.length > 0);
    groups.forEach((g) => g.tasks.forEach((tk) => used.add(tk)));

    const leftover = state.menuTasks.filter((tk) => !used.has(tk));
    if (leftover.length) groups.push({ key: 'other', title: '其他任务', icon: '📦', tasks: leftover });

    const enabledSet = getEnabledTaskSet();
    const runningName = state.schedule?.running?.name || '';

    groups.forEach((g) => {
      const matched = g.tasks.filter((tk) => {
        if (!query) return true;
        return tk.toLowerCase().includes(query) || t(tk, tk).toLowerCase().includes(query);
      });
      if (!matched.length) return;

      const wrap = document.createElement('div');
      const isCollapsed = !query && state.collapsedNav.has(g.key);
      wrap.className = `nav-group${isCollapsed ? ' collapsed' : ''}`;

      const header = document.createElement('div');
      header.className = 'nav-group-header';
      const enabledInGroup = matched.filter((tk) => enabledSet.has(tk)).length;
      const metaBadge = enabledInGroup > 0
        ? `<span class="nav-group-count" title="已启用任务数">${enabledInGroup}</span>`
        : '';
      header.innerHTML = `<span>${g.icon} ${g.title}</span><span class="nav-group-meta">${metaBadge}<span class="chev">▼</span></span>`;
      header.onclick = () => {
        if (state.collapsedNav.has(g.key)) state.collapsedNav.delete(g.key);
        else state.collapsedNav.add(g.key);
        localStorage.setItem('oas_collapsed_groups', JSON.stringify(Array.from(state.collapsedNav)));
        wrap.classList.toggle('collapsed');
      };

      const body = document.createElement('div');
      body.className = 'nav-group-body';
      matched.forEach((tk) => {
        const btn = document.createElement('button');
        btn.className = `nav-item${state.currentView === 'task' && state.currentTask === tk ? ' active' : ''}`;
        const dotHtml = tk === runningName
          ? '<span class="task-dot running" title="正在运行"></span>'
          : (enabledSet.has(tk) ? '<span class="task-dot enabled" title="已启用"></span>' : '');
        btn.innerHTML = `<span class="nav-label" title="${tk}">${t(tk, tk)}</span>${dotHtml}`;
        btn.onclick = () => openTask(tk);
        body.appendChild(btn);
      });

      wrap.appendChild(header);
      wrap.appendChild(body);
      nav.appendChild(wrap);
    });
  }

  // Instances
  async function loadInstances(preferred) {
    const list = await api('/config_list');
    state.instances = Array.isArray(list) ? list : [];
    const sel = $('instanceSelect');
    sel.innerHTML = '';
    state.instances.forEach((name) => {
      const opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      sel.appendChild(opt);
    });
    const saved = preferred || localStorage.getItem('oas_instance');
    state.currentInstance = state.instances.includes(saved) ? saved : (state.instances[0] || '');
    sel.value = state.currentInstance;
    if (state.currentInstance) {
      localStorage.setItem('oas_instance', state.currentInstance);
      connectWS(state.currentInstance);
      loadPlaylists().catch(() => {});
      loadProfiles().then(() => maybeAutoSwitchProfile()).catch(() => {});
    }
  }

  // WebSocket
  function setWsStatus(online, text) {
    $('wsStatusDot').innerHTML = `<span class="dot ${online ? 'online' : 'offline'}"></span><span>${text}</span>`;
  }

  function connectWS(name) {
    if (state.wsTimer) { clearTimeout(state.wsTimer); state.wsTimer = null; }
    if (state.ws) { try { state.ws.close(); } catch (_) {} state.ws = null; }
    state.logs = [];
    renderLogs();

    const ws = new WebSocket(wsUrlFor(name));
    state.ws = ws;

    ws.onopen = () => setWsStatus(true, `已连接 ${name}`);
    ws.onmessage = (ev) => {
      const raw = ev.data;
      try {
        const msg = JSON.parse(raw);
        if (msg && typeof msg === 'object') {
          if ('state' in msg) { state.scriptState = msg.state; renderRunState(); }
          if ('playlist' in msg) { state.playlistStatus = msg.playlist || null; renderPlaylistLiveState(); }
          if ('schedule' in msg) { state.schedule = msg.schedule || { running: {}, pending: [], waiting: [] }; renderSchedule(); }
          if ('log' in msg) appendLog(String(msg.log));
          return;
        }
      } catch (_) {}
      appendLog(String(raw));
    };
    ws.onclose = () => {
      if (state.ws === ws) {
        setWsStatus(false, '连接断开，重连中...');
        state.wsTimer = setTimeout(() => {
          if (state.currentInstance === name) connectWS(name);
        }, 2000);
      }
    };
  }

  function renderRunState() {
    const running = state.scriptState === 1;
    const badge = $('stateBadge');
    badge.className = `state-badge${running ? ' running' : ''}`;
    badge.innerHTML = `<span class="sdot"></span>${running ? '运行中' : (state.scriptState === 2 ? '等待中' : '未运行')}`;
    $('btnStart').style.display = running ? 'none' : '';
    $('btnStop').style.display = running ? '' : 'none';
  }

  async function disableTaskSchedule(task) {
    try {
      await api(
        `/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(task)}/scheduler/enable/value?types=boolean&value=false`,
        { method: 'PUT' }
      );
      if (state.currentTask === task && state.currentTaskData?.scheduler?.enable) {
        state.currentTaskData.scheduler.enable.value = false;
      }
      // 本地即时移除，随后由 WS 刷新权威状态
      const s = state.schedule || {};
      s.pending = (Array.isArray(s.pending) ? s.pending : []).filter((it) => (it.name || it) !== task);
      s.waiting = (Array.isArray(s.waiting) ? s.waiting : []).filter((it) => (it.name || it) !== task);
      state.schedule = s;
      renderSchedule();
      if (state.ws && state.ws.readyState === WebSocket.OPEN) {
        state.ws.send('get_schedule');
      }
      toast(`已从定时队列移除「${t(task, task)}」（参数配置与任务串保留不变）`);
    } catch (e) {
      toast(`移除失败：${e.message}`, 'err');
    }
  }

  function renderQueueList(containerId, countId, items, mode) {
    const box = $(containerId);
    box.innerHTML = '';
    $(countId).textContent = String(items.length);
    if (!items.length) {
      box.innerHTML = `<div class="queue-empty">暂无任务</div>`;
      return;
    }
    items.forEach((it) => {
      const name = it.name || it;
      const nextRun = it.next_run || '';
      const row = document.createElement('div');
      row.className = 'queue-item';
      const imm = isImmediateSentinel(nextRun);
      const actionsHtml = mode === 'running'
        ? `<button class="btn-danger btn-sm" data-act="stop" title="停止当前运行中的实例进程">■ 停止</button>`
        : `<button class="btn-subtle btn-sm" data-act="now" title="立即调度执行此任务">立即执行</button>
           <button class="btn-subtle btn-sm danger-text" data-act="remove" title="关闭此任务的定时调度（不删除参数配置，也不影响任务串）">移除</button>`;
      row.innerHTML = `
        <div class="queue-item-left">
          <span class="q-name" title="${t(name, name)} (${name})">${t(name, name)}</span>
          ${nextRun ? `<span class="q-time${imm ? ' immediate' : ''}">${formatNextRun(nextRun)}</span>` : ''}
        </div>
        <span class="queue-item-right">${actionsHtml}</span>
      `;
      row.onclick = () => openTask(name);
      const stopBtn = row.querySelector('[data-act="stop"]');
      if (stopBtn) {
        stopBtn.onclick = async (e) => {
          e.stopPropagation();
          await triggerStop();
        };
      }
      const nowBtn = row.querySelector('[data-act="now"]');
      if (nowBtn) {
        nowBtn.onclick = async (e) => {
          e.stopPropagation();
          await syncNextRun(name, nowDateTimeStr());
        };
      }
      const rmBtn = row.querySelector('[data-act="remove"]');
      if (rmBtn) {
        rmBtn.onclick = async (e) => {
          e.stopPropagation();
          await disableTaskSchedule(name);
        };
      }
      box.appendChild(row);
    });
  }

  function renderSchedule() {
    const s = state.schedule || {};
    renderQueueList('runningList', 'runningCount', s.running && s.running.name ? [s.running] : [], 'running');
    renderQueueList('pendingList', 'pendingCount', Array.isArray(s.pending) ? s.pending : [], 'queued');
    renderQueueList('waitingList', 'waitingCount', Array.isArray(s.waiting) ? s.waiting : [], 'queued');
    renderNav();
  }

  function appendLog(line) {
    const text = line.replace(/\r?\n$/, '');
    if (!text) return;
    state.logs.push(text);
    if (state.logs.length > 800) state.logs.splice(0, state.logs.length - 800);
    renderLogs();
  }

  function renderLogs() {
    const filter = ($('logFilter').value || '').trim().toLowerCase();
    const viewer = $('logViewer');
    const frag = document.createDocumentFragment();
    state.logs.forEach((line) => {
      if (filter && !line.toLowerCase().includes(filter)) return;
      const div = document.createElement('div');
      if (/\bERROR\b|\bCRITICAL\b/.test(line)) div.className = 'log-line-error';
      else if (/\bWARN(ING)?\b/.test(line)) div.className = 'log-line-warn';
      else div.className = 'log-line-info';
      div.textContent = line;
      frag.appendChild(div);
    });
    viewer.innerHTML = '';
    viewer.appendChild(frag);
    if ($('logAutoScroll').checked) viewer.scrollTop = viewer.scrollHeight;
  }

  function switchView(view) {
    state.currentView = view;
    hidePopover();
    document.querySelectorAll('.view').forEach((el) => el.classList.remove('active'));
    if (view === 'overview') $('viewOverview').classList.add('active');
    else if (view === 'playlists') { $('viewPlaylists').classList.add('active'); loadPlaylists().catch((e) => toast(e.message, 'err')); }
    else if (view === 'profiles') { $('viewProfiles').classList.add('active'); renderProfiles(); }
    else if (view === 'task') $('viewTask').classList.add('active');
    else if (view === 'settings') $('viewSettings').classList.add('active');
    $('sidebar').classList.remove('open');
    renderNav();
  }

  // -------------------- 每日方案（单选互斥 + 按星期自动切换） --------------------
  const WEEKDAY_LABELS = [
    { d: 1, short: '一', full: '周一' },
    { d: 2, short: '二', full: '周二' },
    { d: 3, short: '三', full: '周三' },
    { d: 4, short: '四', full: '周四' },
    { d: 5, short: '五', full: '周五' },
    { d: 6, short: '六', full: '周六' },
    { d: 7, short: '日', full: '周日' },
  ];
  const PROFILE_SKIP_TASKS = new Set(['Script', 'GlobalGame', 'Restart']);
  const PROFILE_COMMON_ORDER = [
    'Orochi', 'Sougenbi', 'FallenSun', 'EternitySea', 'GoryouRealm',
    'RealmRaid', 'RyouToppa', 'AreaBoss', 'Exploration', 'TrueOrochi',
    'DemonEncounter', 'EvoZone',
  ];

  function todayIsoWeekday() {
    const g = new Date().getDay();
    return g === 0 ? 7 : g;
  }

  function todayDateStr() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  function formatWeekdays(days) {
    const arr = Array.isArray(days) ? [...new Set(days.map(Number).filter((x) => x >= 1 && x <= 7))].sort((a, b) => a - b) : [];
    if (!arr.length) return '仅手动';
    if (arr.length === 7) return '每天';
    const map = Object.fromEntries(WEEKDAY_LABELS.map((x) => [x.d, x.short]));
    return `周${arr.map((x) => map[x]).join('、')}`;
  }

  function getInstanceProfileBucket(inst = state.currentInstance) {
    if (!inst) return { autoWeekday: false, activeId: '', lastAutoDate: '', profiles: [] };
    if (!state.profilesStore[inst] || typeof state.profilesStore[inst] !== 'object') {
      state.profilesStore[inst] = { autoWeekday: false, activeId: '', lastAutoDate: '', profiles: [] };
    }
    const b = state.profilesStore[inst];
    if (!Array.isArray(b.profiles)) b.profiles = [];
    if (typeof b.autoWeekday !== 'boolean') b.autoWeekday = false;
    if (typeof b.activeId !== 'string') b.activeId = '';
    if (typeof b.lastAutoDate !== 'string') b.lastAutoDate = '';
    return b;
  }

  function getActiveProfile(inst = state.currentInstance) {
    const b = getInstanceProfileBucket(inst);
    return b.profiles.find((p) => p.id === b.activeId) || null;
  }

  async function loadProfiles() {
    if (state.profilesSupported) {
      try {
        const res = await fetch('/__oas_web_profiles', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          state.profilesStore = data && typeof data === 'object' ? data : {};
          renderProfiles();
          renderNav();
          return;
        }
      } catch (_) {}
    }
    try {
      const raw = localStorage.getItem('oas_web_profiles_v1');
      state.profilesStore = raw ? JSON.parse(raw) : {};
    } catch (_) {
      state.profilesStore = {};
    }
    renderProfiles();
    renderNav();
  }

  async function persistProfiles() {
    if (state.profilesSupported) {
      const res = await fetch('/__oas_web_profiles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.profilesStore),
      });
      if (!res.ok) throw new Error(`保存方案失败: ${res.status}`);
      return;
    }
    localStorage.setItem('oas_web_profiles_v1', JSON.stringify(state.profilesStore));
  }

  async function snapshotTaskArgs(task) {
    const data = await api(`/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(task)}/args`);
    const snap = {};
    Object.entries(data || {}).forEach(([groupName, fields]) => {
      if (!Array.isArray(fields)) return;
      fields.forEach((f) => {
        if (!f || !f.name) return;
        // 跳过易变时间戳，避免切换方案时覆盖原有下次运行时间
        if (groupName === 'scheduler' && f.name === 'next_run') return;
        snap[`${groupName}.${f.name}`] = {
          type: f.type || 'string',
          value: f.value,
        };
      });
    });
    return snap;
  }

  async function applyProfile(profile, { isAuto = false } = {}) {
    if (!state.currentInstance || !profile) return;
    const bucket = getInstanceProfileBucket();
    const tasks = profile.tasks && typeof profile.tasks === 'object' ? profile.tasks : {};
    let appliedCount = 0;
    const failed = [];

    for (const [taskName, fieldMap] of Object.entries(tasks)) {
      if (!fieldMap || typeof fieldMap !== 'object') continue;
      for (const [key, entry] of Object.entries(fieldMap)) {
        const dot = key.indexOf('.');
        if (dot <= 0) continue;
        const groupName = key.slice(0, dot);
        const argName = key.slice(dot + 1);
        if (groupName === 'scheduler' && argName === 'next_run') continue;
        const types = entry?.type || 'string';
        const val = entry?.value;
        const url = `/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(taskName)}/${encodeURIComponent(groupName)}/${encodeURIComponent(argName)}/value?types=${encodeURIComponent(types)}&value=${encodeURIComponent(String(val ?? ''))}`;
        try {
          await api(url, { method: 'PUT' });
          appliedCount += 1;
        } catch (e) {
          failed.push(`${taskName}.${key}`);
        }
      }
    }

    bucket.activeId = profile.id;
    if (isAuto) bucket.lastAutoDate = todayDateStr();
    await persistProfiles();

    if (state.currentView === 'task' && state.currentTask && tasks[state.currentTask]) {
      openTask(state.currentTask).catch(() => {});
    }
    renderProfiles();
    renderNav();

    const prefix = isAuto ? `已按今日（${WEEKDAY_LABELS[todayIsoWeekday() - 1].full}）自动切换至` : '已启用方案';
    if (failed.length) {
      toast(`${prefix}「${profile.name}」（同步 ${appliedCount} 项，失败 ${failed.length} 项）`, 'err');
    } else {
      toast(`${prefix}「${profile.name}」（已同步 ${appliedCount} 项参数）`);
    }
  }

  async function maybeAutoSwitchProfile() {
    if (!state.currentInstance) return;
    const bucket = getInstanceProfileBucket();
    if (!bucket.autoWeekday) return;
    const todayStr = todayDateStr();
    if (bucket.lastAutoDate === todayStr) return;
    const w = todayIsoWeekday();
    const matched = bucket.profiles.find((p) => Array.isArray(p.weekdays) && p.weekdays.map(Number).includes(w));
    if (!matched) {
      bucket.lastAutoDate = todayStr;
      await persistProfiles().catch(() => {});
      renderProfiles();
      return;
    }
    await applyProfile(matched, { isAuto: true });
  }

  function summarizeProfileTask(taskName, fieldMap) {
    const parts = [];
    const en = fieldMap?.['scheduler.enable']?.value;
    if (en !== undefined) parts.push(en ? '定时开' : '定时关');
    const layer = fieldMap?.['orochi_config.layer']?.value;
    if (layer) parts.push(String(layer));
    const userStatus = fieldMap?.['orochi_config.user_status']?.value;
    if (userStatus) parts.push(t(String(userStatus), String(userStatus)));
    const preOn = fieldMap?.['general_battle_config.pre_battle_preset_enable']?.value;
    const presetOn = fieldMap?.['general_battle_config.preset_enable']?.value;
    if (preOn || presetOn) {
      const g = fieldMap?.['general_battle_config.preset_group']?.value ?? 1;
      const tm = fieldMap?.['general_battle_config.preset_team']?.value ?? 1;
      parts.push(`${preOn ? '战前预设' : '准备预设'}(${g},${tm})`);
    }
    const lock = fieldMap?.['general_battle_config.lock_team_enable']?.value;
    if (lock === true) parts.push('锁阵容');
    if (!parts.length) parts.push(`${Object.keys(fieldMap || {}).length} 项参数`);
    return parts.join(' · ');
  }

  function renderProfiles() {
    const listEl = $('profileList');
    const bannerEl = $('profileStatusBanner');
    const autoSw = $('profileAutoWeekday');
    if (!listEl || !bannerEl || !autoSw) return;

    const bucket = getInstanceProfileBucket();
    autoSw.checked = !!bucket.autoWeekday;
    const todayW = todayIsoWeekday();
    const todayLabel = WEEKDAY_LABELS[todayW - 1].full;
    const active = getActiveProfile();
    const todayMatch = bucket.profiles.find((p) => Array.isArray(p.weekdays) && p.weekdays.map(Number).includes(todayW));

    bannerEl.style.display = 'flex';
    bannerEl.className = `playlist-live-banner${active ? ' finished-ok' : ''}`;
    bannerEl.innerHTML = `
      <div class="playlist-live-info">
        <div class="playlist-live-title">当前实例：${escapeHtml(state.currentInstance || '未选择')} · 今天是${todayLabel}</div>
        <div class="playlist-live-meta">当前启用：${active ? `「${escapeHtml(active.name)}」` : '无'}${todayMatch ? `　|　今日绑定方案：「${escapeHtml(todayMatch.name)}」` : '　|　今日未绑定自动方案'}</div>
      </div>
      <div class="playlist-live-actions">
        ${!state.profilesSupported ? '<span class="pill pill-warn">浏览器本地存储</span>' : '<span class="pill pill-green">已存本地文件</span>'}
      </div>
    `;

    listEl.innerHTML = '';
    if (!bucket.profiles.length) {
      const empty = document.createElement('div');
      empty.className = 'card';
      empty.innerHTML = `<div class="profile-summary-body">还没有每日方案。先在左侧把「八岐大蛇」配成你想要的状态（如神罚 + 预设 4,4），再点右上角 <b>＋ 新建方案</b> 勾选「八岐大蛇」保存成快照；之后就能单选切换或绑定周几自动切，无需再建 oas2！</div>`;
      listEl.appendChild(empty);
      return;
    }

    bucket.profiles.forEach((prof) => {
      const isActive = prof.id === bucket.activeId;
      const isToday = Array.isArray(prof.weekdays) && prof.weekdays.map(Number).includes(todayW);
      const card = document.createElement('div');
      card.className = `card playlist-card profile-card${isActive ? ' active' : ''}`;

      const head = document.createElement('div');
      head.className = 'playlist-card-head';

      const left = document.createElement('div');
      left.className = 'playlist-card-title-wrap';
      left.style.cursor = 'pointer';
      left.onclick = () => applyProfile(prof).catch((e) => toast(e.message, 'err'));

      const radio = document.createElement('span');
      radio.className = 'profile-radio';
      radio.title = isActive ? '当前已启用（点击可重新同步参数）' : '点击启用此方案';
      left.appendChild(radio);

      const title = document.createElement('span');
      title.className = 'playlist-card-title';
      title.textContent = prof.name;
      left.appendChild(title);

      const wkPill = document.createElement('span');
      wkPill.className = `pill ${isToday ? 'pill-green' : 'pill-muted'}`;
      wkPill.textContent = formatWeekdays(prof.weekdays) + (isToday ? ' · 今日' : '');
      left.appendChild(wkPill);

      if (isActive) {
        const actPill = document.createElement('span');
        actPill.className = 'pill pill-blue';
        actPill.textContent = '已启用';
        left.appendChild(actPill);
      }

      const actions = document.createElement('div');
      actions.className = 'playlist-card-actions';

      const btnApply = document.createElement('button');
      btnApply.type = 'button';
      btnApply.className = `${isActive ? 'btn-subtle' : 'btn-primary'} btn-sm`;
      btnApply.textContent = isActive ? '重新同步' : '启用此方案';
      btnApply.onclick = () => applyProfile(prof).catch((e) => toast(e.message, 'err'));
      actions.appendChild(btnApply);

      const btnSnap = document.createElement('button');
      btnSnap.type = 'button';
      btnSnap.className = 'btn-subtle btn-sm';
      btnSnap.textContent = '从当前更新';
      btnSnap.title = '用当前实例最新参数覆盖此方案内的任务快照';
      btnSnap.onclick = async () => {
        try {
          const taskNames = Object.keys(prof.tasks || {});
          if (!taskNames.length) { toast('该方案未包含任务', 'err'); return; }
          const nextTasks = {};
          for (const tk of taskNames) nextTasks[tk] = await snapshotTaskArgs(tk);
          prof.tasks = nextTasks;
          await persistProfiles();
          renderProfiles();
          toast(`已用当前配置更新「${prof.name}」`);
        } catch (e) { toast(e.message, 'err'); }
      };
      actions.appendChild(btnSnap);

      const btnEdit = document.createElement('button');
      btnEdit.type = 'button';
      btnEdit.className = 'btn-subtle btn-sm';
      btnEdit.textContent = '编辑';
      btnEdit.onclick = () => openProfileModal(prof);
      actions.appendChild(btnEdit);

      const btnDup = document.createElement('button');
      btnDup.type = 'button';
      btnDup.className = 'btn-subtle btn-sm';
      btnDup.textContent = '复制';
      btnDup.onclick = async () => {
        const copy = {
          id: `prof_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          name: `${prof.name} 副本`,
          weekdays: [],
          tasks: JSON.parse(JSON.stringify(prof.tasks || {})),
        };
        bucket.profiles.push(copy);
        try {
          await persistProfiles();
          renderProfiles();
          toast(`已复制为「${copy.name}」`);
        } catch (e) { toast(e.message, 'err'); }
      };
      actions.appendChild(btnDup);

      const btnDel = document.createElement('button');
      btnDel.type = 'button';
      btnDel.className = 'btn-subtle btn-sm danger-text';
      btnDel.textContent = '删除';
      btnDel.onclick = () => {
        const p = document.createElement('div');
        p.textContent = `确认删除方案「${prof.name}」吗？（不会影响当前实例已生效的参数）`;
        openModal({
          title: '删除方案',
          bodyEl: p,
          confirmText: '删除',
          onConfirm: async () => {
            bucket.profiles = bucket.profiles.filter((x) => x.id !== prof.id);
            if (bucket.activeId === prof.id) bucket.activeId = '';
            await persistProfiles();
            renderProfiles();
            renderNav();
            toast(`已删除「${prof.name}」`);
          },
        });
      };
      actions.appendChild(btnDel);

      head.appendChild(left);
      head.appendChild(actions);
      card.appendChild(head);

      const body = document.createElement('div');
      body.className = 'profile-summary-body';
      const entries = Object.entries(prof.tasks || {});
      if (!entries.length) {
        body.textContent = '未包含任务';
      } else {
        entries.forEach(([tk, fmap]) => {
          const line = document.createElement('div');
          line.className = 'profile-diff-line';
          line.innerHTML = `<span class="profile-diff-task">${escapeHtml(t(tk, tk))}</span><span>${escapeHtml(summarizeProfileTask(tk, fmap))}</span>`;
          body.appendChild(line);
        });
      }
      card.appendChild(body);
      listEl.appendChild(card);
    });
  }

  function openProfileModal(existing = null) {
    const bucket = getInstanceProfileBucket();
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-direction:column;gap:14px;';

    const nameRow = document.createElement('div');
    nameRow.innerHTML = `<div class="setting-hint" style="margin-bottom:6px">方案名称</div>`;
    const nameInp = document.createElement('input');
    nameInp.type = 'text';
    nameInp.className = 'ctrl-input';
    nameInp.style.width = '100%';
    nameInp.placeholder = '例如：周四神罚 / 周二悲鸣 / 周末组队';
    nameInp.value = existing ? existing.name : '';
    nameRow.appendChild(nameInp);
    wrap.appendChild(nameRow);

    const takenMap = {};
    bucket.profiles.forEach((p) => {
      if (existing && p.id === existing.id) return;
      (p.weekdays || []).forEach((d) => { takenMap[Number(d)] = p.name; });
    });
    const selectedDays = new Set((existing?.weekdays || []).map(Number));
    const wkWrap = document.createElement('div');
    wkWrap.innerHTML = `<div class="setting-hint" style="margin-bottom:6px">绑定星期（可选，多选；虚线表示已绑定给其他方案，保存时会改绑到当前方案）</div>`;
    const chips = document.createElement('div');
    chips.className = 'profile-weekdays';
    WEEKDAY_LABELS.forEach(({ d, short, full }) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `weekday-chip${selectedDays.has(d) ? ' active' : ''}${takenMap[d] ? ' taken' : ''}`;
      chip.textContent = takenMap[d] ? `${short}·占` : short;
      chip.title = takenMap[d] ? `${full}（当前绑定：${takenMap[d]}）` : full;
      chip.onclick = () => {
        if (selectedDays.has(d)) selectedDays.delete(d);
        else selectedDays.add(d);
        chip.classList.toggle('active');
      };
      chips.appendChild(chip);
    });
    wkWrap.appendChild(chips);
    wrap.appendChild(wkWrap);

    const taskWrap = document.createElement('div');
    taskWrap.innerHTML = `<div class="setting-hint" style="margin-bottom:6px">包含的任务（保存时自动抓取这些任务当前的配置；公共设置如桌面版、庭院皮肤不会被纳入）</div>`;
    const picker = document.createElement('div');
    picker.className = 'profile-task-picker';
    const existingTasks = new Set(Object.keys(existing?.tasks || {}));
    const availableTasks = state.menuTasks.filter((tk) => !PROFILE_SKIP_TASKS.has(tk));
    const sortedTasks = [
      ...PROFILE_COMMON_ORDER.filter((tk) => availableTasks.includes(tk)),
      ...availableTasks.filter((tk) => !PROFILE_COMMON_ORDER.includes(tk)),
    ];
    const checkMap = new Map();
    sortedTasks.forEach((tk) => {
      const lbl = document.createElement('label');
      lbl.className = 'profile-task-opt';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = existing ? existingTasks.has(tk) : tk === 'Orochi';
      checkMap.set(tk, cb);
      lbl.appendChild(cb);
      lbl.appendChild(document.createTextNode(t(tk, tk)));
      picker.appendChild(lbl);
    });
    taskWrap.appendChild(picker);
    wrap.appendChild(taskWrap);

    openModal({
      title: existing ? `编辑方案「${existing.name}」` : '新建每日方案',
      bodyEl: wrap,
      confirmText: '保存',
      onConfirm: async () => {
        const name = nameInp.value.trim();
        if (!name) { toast('请输入方案名称', 'err'); return false; }
        const picked = [...checkMap.entries()].filter(([, cb]) => cb.checked).map(([tk]) => tk);
        if (!picked.length) { toast('请至少选择一个任务', 'err'); return false; }

        const days = [...selectedDays].sort((a, b) => a - b);
        const nextTasks = {};
        for (const tk of picked) {
          if (existing && existing.tasks && existing.tasks[tk]) {
            nextTasks[tk] = existing.tasks[tk];
          } else {
            nextTasks[tk] = await snapshotTaskArgs(tk);
          }
        }

        // 确保同一个星期只绑定一个方案
        bucket.profiles.forEach((p) => {
          if (existing && p.id === existing.id) return;
          if (Array.isArray(p.weekdays)) {
            p.weekdays = p.weekdays.filter((d) => !selectedDays.has(Number(d)));
          }
        });

        if (existing) {
          existing.name = name;
          existing.weekdays = days;
          existing.tasks = nextTasks;
        } else {
          bucket.profiles.push({
            id: `prof_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
            name,
            weekdays: days,
            tasks: nextTasks,
          });
        }
        await persistProfiles();
        renderProfiles();
        renderNav();
        toast(existing ? `已保存「${name}」` : `已新建「${name}」`);
      },
    });
  }

  // -------------------- 任务串（顺序执行队列） --------------------
  async function loadPlaylists() {
    if (!state.currentInstance) return;
    try {
      const res = await api(`/playlist/${encodeURIComponent(state.currentInstance)}`);
      state.playlistSupported = true;
      state.playlists = Array.isArray(res?.playlists) ? res.playlists : [];
      if ('status' in (res || {})) state.playlistStatus = res.status || null;
    } catch (e) {
      const msg = String(e?.message || '');
      if (/404|not found/i.test(msg)) {
        state.playlistSupported = false;
        state.playlists = [];
        state.playlistStatus = null;
      } else {
        throw e;
      }
    }
    renderPlaylists();
    renderPlaylistLiveState();
  }

  async function savePlaylist(pl) {
    const saved = await api(`/playlist/${encodeURIComponent(state.currentInstance)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pl),
    });
    const idx = state.playlists.findIndex((x) => x.id === saved.id);
    if (idx >= 0) state.playlists[idx] = saved;
    else state.playlists.push(saved);
    renderPlaylists();
    return saved;
  }

  function renderPlaylistLiveState() {
    const st = state.playlistStatus;
    const fillBanner = (el) => {
      if (!el) return;
      if (!st || (!st.running && !st.finished)) {
        el.style.display = 'none';
        el.innerHTML = '';
        return;
      }
      const results = st.results || {};
      const okCount = Object.values(results).filter((r) => r.status === 'ok').length;
      const failCount = Object.values(results).filter((r) => r.status === 'failed').length;
      el.style.display = 'flex';
      el.className = `playlist-live-banner${st.running ? '' : (failCount > 0 ? ' finished-fail' : ' finished-ok')}`;
      const titleText = st.running
        ? `正在执行任务串：${st.name}（${st.index || 0}/${st.total || 0}）`
        : (failCount > 0
          ? `任务串已结束：${st.name}（成功 ${okCount} / 失败 ${failCount}，实例已自动停止）`
          : `任务串已完成：${st.name}（全部 ${okCount} 项成功，实例已自动停止）`);
      const metaText = st.running && st.current_task
        ? `当前任务：${t(st.current_task, st.current_task)}（${st.current_task}）· 失败将标红跳过并继续`
        : `更新时间：${st.updated_at || ''}`;
      el.innerHTML = `
        <div class="playlist-live-info">
          <div class="playlist-live-title">${titleText}</div>
          <div class="playlist-live-meta">${metaText}</div>
        </div>
        <div class="playlist-live-actions">
          ${state.currentView !== 'overview' ? '<button class="btn-subtle btn-sm" data-act="log">查看日志</button>' : ''}
          ${state.currentView !== 'playlists' ? '<button class="btn-subtle btn-sm" data-act="pl">查看任务串</button>' : ''}
          ${st.running ? '<button class="btn-danger btn-sm" data-act="stop">■ 停止</button>' : ''}
        </div>
      `;
      const logBtn = el.querySelector('[data-act="log"]');
      if (logBtn) logBtn.onclick = () => switchView('overview');
      const plBtn = el.querySelector('[data-act="pl"]');
      if (plBtn) plBtn.onclick = () => switchView('playlists');
      const stopBtn = el.querySelector('[data-act="stop"]');
      if (stopBtn) stopBtn.onclick = () => triggerStop();
    };
    fillBanner($('overviewPlaylistBanner'));
    fillBanner($('playlistLiveBanner'));
    renderNav();
    if (state.currentView === 'playlists') renderPlaylists();
  }

  function openNewPlaylistModal() {
    const inp = document.createElement('input');
    inp.placeholder = '例如：日常一条龙 / 周末刷御魂';
    openModal({
      title: '新建任务串',
      bodyEl: inp,
      confirmText: '创建',
      onConfirm: async () => {
        const name = inp.value.trim();
        if (!name) return false;
        await savePlaylist({ name, tasks: [] });
        toast(`已创建任务串「${name}」`);
      },
    });
  }

  function openDuplicatePlaylistModal(pl) {
    const wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.gap = '10px';
    const nameInp = document.createElement('input');
    nameInp.value = `${pl.name}（副本）`;
    const lbl1 = document.createElement('div');
    lbl1.style.fontSize = '12px';
    lbl1.style.color = 'var(--ink-secondary)';
    lbl1.textContent = '新任务串名称';
    const lbl2 = document.createElement('div');
    lbl2.style.fontSize = '12px';
    lbl2.style.color = 'var(--ink-secondary)';
    lbl2.textContent = '复制到实例';
    const sel = document.createElement('select');
    state.instances.forEach((inst) => {
      const opt = document.createElement('option');
      opt.value = inst;
      opt.textContent = inst === state.currentInstance ? `${inst}（当前实例）` : inst;
      if (inst === state.currentInstance) opt.selected = true;
      sel.appendChild(opt);
    });
    wrap.append(lbl1, nameInp, lbl2, sel);
    openModal({
      title: `复制任务串「${pl.name}」`,
      bodyEl: wrap,
      confirmText: '复制',
      onConfirm: async () => {
        const dest = sel.value || state.currentInstance;
        const newName = nameInp.value.trim() || `${pl.name}（副本）`;
        await api(`/playlist/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(pl.id)}/duplicate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dest_config: dest, name: newName }),
        });
        if (dest === state.currentInstance) await loadPlaylists();
        toast(`已复制到 ${dest}：${newName}`);
      },
    });
  }

  function getAddableTasks() {
    const excluded = new Set(['Script']);
    const list = [];
    CURATED_GROUPS.forEach((g) => {
      g.tasks.forEach((tk) => {
        if (!excluded.has(tk) && state.menuTasks.includes(tk)) list.push({ group: g.title, task: tk });
      });
    });
    const used = new Set(list.map((x) => x.task));
    state.menuTasks.forEach((tk) => {
      if (!excluded.has(tk) && !used.has(tk)) list.push({ group: '其他任务', task: tk });
    });
    return list;
  }

  function renderPlaylists() {
    const box = $('playlistList');
    if (!box) return;
    box.innerHTML = '';
    const newBtn = $('btnNewPlaylist');
    if (newBtn) newBtn.style.display = state.playlistSupported ? '' : 'none';
    if (!state.playlistSupported) {
      const empty = document.createElement('div');
      empty.className = 'card playlist-empty-card';
      empty.innerHTML = `
        <div style="font-weight:600;color:var(--ink);margin-bottom:6px;">当前后端未安装「任务串」可选插件</div>
        <div>其余所有功能（运行总览、实时日志、任务配置、立即执行、定时移除、深浅主题、中文翻译）均已可正常配合官方 OAS 后端使用。</div>
        <div style="margin-top:8px;">如需启用「任务串」，请运行 <code>python install.py --oas-dir &lt;OAS路径&gt; --with-playlist</code> 并重启 OAS 服务。</div>
      `;
      box.appendChild(empty);
      return;
    }
    if (!state.playlists.length) {
      const empty = document.createElement('div');
      empty.className = 'card playlist-empty-card';
      empty.innerHTML = `
        <div>还没有任务串。把常用任务串成一串，打开电脑后一键按顺序执行，跑完自动停止。</div>
        <button class="btn-primary btn-sm" type="button">＋ 新建第一个任务串</button>
      `;
      empty.querySelector('button').onclick = openNewPlaylistModal;
      box.appendChild(empty);
      return;
    }

    const st = state.playlistStatus;
    const addable = getAddableTasks();
    const statusLabelMap = {
      ok: ['已完成', 'ok'],
      failed: ['失败·已跳过', 'failed'],
      running: ['执行中', 'running'],
      pending: ['待执行', 'pending'],
    };

    state.playlists.forEach((pl) => {
      const card = document.createElement('div');
      card.className = 'card playlist-card';
      const tasks = Array.isArray(pl.tasks) ? pl.tasks : [];
      const enabledCount = tasks.filter((x) => x.enable !== false).length;
      const isThisPl = st && st.id === pl.id;

      const head = document.createElement('div');
      head.className = 'playlist-card-head';
      head.innerHTML = `
        <div class="playlist-card-title-wrap">
          <span class="playlist-card-title">${pl.name}</span>
          <span class="playlist-card-meta">${enabledCount} 项启用 / 共 ${tasks.length} 项</span>
        </div>
        <div class="playlist-card-actions">
          <button class="btn-primary btn-sm" data-act="run">▶ 执行本串</button>
          <button class="btn-subtle btn-sm" data-act="dup">复制</button>
          <button class="btn-subtle btn-sm" data-act="ren">重命名</button>
          <button class="btn-subtle btn-sm danger-text" data-act="del">删除</button>
        </div>
      `;

      head.querySelector('[data-act="run"]').onclick = async () => {
        try {
          const res = await api(`/playlist/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(pl.id)}/run`, { method: 'POST' });
          state.playlistStatus = res.status || null;
          state.scriptState = 1;
          renderRunState();
          renderPlaylistLiveState();
          toast(`已开始执行任务串「${pl.name}」`);
          switchView('overview');
        } catch (e) {
          toast(e.message, 'err');
        }
      };
      head.querySelector('[data-act="dup"]').onclick = () => openDuplicatePlaylistModal(pl);
      head.querySelector('[data-act="ren"]').onclick = () => {
        const inp = document.createElement('input');
        inp.value = pl.name;
        openModal({
          title: '重命名任务串',
          bodyEl: inp,
          confirmText: '保存',
          onConfirm: async () => {
            const name = inp.value.trim();
            if (!name || name === pl.name) return false;
            await savePlaylist({ ...pl, name });
            toast('已重命名');
          },
        });
      };
      head.querySelector('[data-act="del"]').onclick = () => {
        const p = document.createElement('div');
        p.textContent = `确认删除任务串「${pl.name}」吗？`;
        openModal({
          title: '删除任务串',
          bodyEl: p,
          confirmText: '删除',
          onConfirm: async () => {
            await api(`/playlist/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(pl.id)}`, { method: 'DELETE' });
            state.playlists = state.playlists.filter((x) => x.id !== pl.id);
            renderPlaylists();
            toast(`已删除「${pl.name}」`);
          },
        });
      };

      const rows = document.createElement('div');
      rows.className = 'playlist-rows';
      if (!tasks.length) {
        rows.innerHTML = `<div class="playlist-empty-rows">暂未添加任务，在下方选择任务并点击“添加”</div>`;
      } else {
        tasks.forEach((item, idx) => {
          const enabled = item.enable !== false;
          const row = document.createElement('div');
          row.className = `playlist-row${enabled ? '' : ' disabled'}`;
          const res = isThisPl && st.results ? st.results[item.task] : null;
          const pillInfo = res && statusLabelMap[res.status] ? statusLabelMap[res.status] : null;
          const pillHtml = pillInfo
            ? `<span class="playlist-status-pill ${pillInfo[1]}" title="${res.message || ''}">${pillInfo[0]}</span>`
            : '';
          row.innerHTML = `
            <div class="playlist-row-left">
              <span class="playlist-idx">${idx + 1}</span>
              <label class="switch" title="任务启用：仅控制是否参与本任务串，不影响定时调度器">
                <input type="checkbox" ${enabled ? 'checked' : ''} />
                <span class="slider"></span>
              </label>
              <button class="playlist-task-link" type="button" title="点击打开任务参数配置">${t(item.task, item.task)}</button>
              <span class="playlist-task-code">${item.task}</span>
              ${pillHtml}
            </div>
            <div class="playlist-row-right">
              <button class="btn-subtle btn-sm" data-act="up" title="上移" ${idx === 0 ? 'disabled' : ''}>↑</button>
              <button class="btn-subtle btn-sm" data-act="down" title="下移" ${idx === tasks.length - 1 ? 'disabled' : ''}>↓</button>
              <button class="btn-subtle btn-sm danger-text" data-act="rm" title="移除">✕</button>
            </div>
          `;
          row.querySelector('input[type="checkbox"]').onchange = async (e) => {
            const nextTasks = tasks.map((x, i) => (i === idx ? { ...x, enable: e.target.checked } : x));
            await savePlaylist({ ...pl, tasks: nextTasks });
          };
          row.querySelector('.playlist-task-link').onclick = () => openTask(item.task);
          row.querySelector('[data-act="up"]').onclick = async () => {
            if (idx === 0) return;
            const nextTasks = tasks.slice();
            [nextTasks[idx - 1], nextTasks[idx]] = [nextTasks[idx], nextTasks[idx - 1]];
            await savePlaylist({ ...pl, tasks: nextTasks });
          };
          row.querySelector('[data-act="down"]').onclick = async () => {
            if (idx >= tasks.length - 1) return;
            const nextTasks = tasks.slice();
            [nextTasks[idx], nextTasks[idx + 1]] = [nextTasks[idx + 1], nextTasks[idx]];
            await savePlaylist({ ...pl, tasks: nextTasks });
          };
          row.querySelector('[data-act="rm"]').onclick = async () => {
            const nextTasks = tasks.filter((_, i) => i !== idx);
            await savePlaylist({ ...pl, tasks: nextTasks });
          };
          rows.appendChild(row);
        });
      }

      const addBar = document.createElement('div');
      addBar.className = 'playlist-add-bar';
      const sel = document.createElement('select');
      const byGroup = new Map();
      addable.forEach(({ group, task }) => {
        if (!byGroup.has(group)) byGroup.set(group, []);
        byGroup.get(group).push(task);
      });
      byGroup.forEach((groupTasks, groupName) => {
        const og = document.createElement('optgroup');
        og.label = groupName;
        groupTasks.forEach((tk) => {
          const opt = document.createElement('option');
          opt.value = tk;
          opt.textContent = `${t(tk, tk)} (${tk})`;
          og.appendChild(opt);
        });
        sel.appendChild(og);
      });
      const addBtn = document.createElement('button');
      addBtn.className = 'btn-subtle btn-sm';
      addBtn.type = 'button';
      addBtn.textContent = '＋ 添加任务';
      addBtn.onclick = async () => {
        const tk = sel.value;
        if (!tk) return;
        const nextTasks = [...tasks, { task: tk, enable: true }];
        await savePlaylist({ ...pl, tasks: nextTasks });
      };
      addBar.append(sel, addBtn);

      card.append(head, rows, addBar);
      box.appendChild(card);
    });
  }

  async function triggerStart() {
    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      state.ws.send('start');
      return;
    }
    await api(`/${encodeURIComponent(state.currentInstance)}/start`);
  }

  async function triggerStop() {
    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      state.ws.send('stop');
      return;
    }
    await api(`/${encodeURIComponent(state.currentInstance)}/stop`);
  }

  async function syncNextRun(task, targetDt, autoStart = true) {
    // 1. 若任务未启用，先自动启用
    const taskArgs = state.currentTask === task && state.currentTaskData
      ? state.currentTaskData
      : await api(`/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(task)}/args`).catch(() => null);
    const enField = (taskArgs?.scheduler || []).find((f) => f.name === 'enable');
    if (enField && !enField.value) {
      await api(
        `/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(task)}/scheduler/enable/value?types=boolean&value=true`,
        { method: 'PUT' }
      );
      enField.value = true;
    }

    // 2. 直接写入 next_run，避免旧后端 sync_next_run 因 server_update=True 把 Restart 推回明天 09:05
    await api(
      `/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(task)}/scheduler/next_run/value?types=date_time&value=${encodeURIComponent(targetDt)}`,
      { method: 'PUT' }
    );
    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      try { state.ws.send('get_schedule'); } catch (_) {}
    }

    // 3. 同步当前页面内存值并刷新
    if (state.currentTask === task && state.currentTaskData?.scheduler) {
      const nr = state.currentTaskData.scheduler.find((f) => f.name === 'next_run');
      if (nr) nr.value = targetDt;
      renderTaskPage();
    }

    // 4. 若当前实例未运行，自动触发启动（优先走 WebSocket，避免旧后端 HTTP /start 漏 await）
    if (autoStart && state.scriptState !== 1) {
      await triggerStart();
      toast(`已将「${t(task, task)}」设为立即执行并启动实例`);
    } else {
      toast(`已将「${t(task, task)}」设为立即执行`);
    }
    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      setTimeout(() => {
        try { state.ws.send('get_schedule'); } catch (_) {}
      }, 400);
    }
  }

  async function saveArg(task, group, argName, types, value) {
    const url = `/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(task)}/${encodeURIComponent(group)}/${encodeURIComponent(argName)}/value?types=${encodeURIComponent(types)}&value=${encodeURIComponent(String(value))}`;
    await api(url, { method: 'PUT' });
    // 同步内存状态并轻量化刷新摘要/条件显隐
    const list = state.currentTaskData?.[group];
    if (Array.isArray(list)) {
      const f = list.find((x) => x.name === argName);
      if (f) {
        if (types === 'boolean') f.value = value === true || value === 'true';
        else if (types === 'integer') f.value = Number(value);
        else if (types === 'number') f.value = Number(value);
        else f.value = value;
      }
    }
    toast(`已保存 ${t(argName, argName)}`);
  }

  // —— 渐进式披露：判断核心分组、默认值与条件依赖 ——
  function getFieldValue(data, group, name) {
    const list = data?.[group];
    if (!Array.isArray(list)) return undefined;
    const f = list.find((x) => x.name === name);
    return f ? f.value : undefined;
  }

  function findFieldValueAny(data, name) {
    for (const fs of Object.values(data || {})) {
      if (!Array.isArray(fs)) continue;
      const f = fs.find((x) => x.name === name);
      if (f) return f.value;
    }
    return undefined;
  }

  function orderGroups(task, data) {
    const keys = Object.keys(data || {}).filter((k) => Array.isArray(data[k]) && data[k].length > 0);
    if (task === 'Script') {
      const pref = ['desktop', 'anti_ban', 'device', 'error', 'optimization'];
      return [...pref.filter((k) => keys.includes(k)), ...keys.filter((k) => !pref.includes(k))];
    }
    const core = [];
    const mid = [];
    const tail = [];
    keys.forEach((k) => {
      if (k === 'scheduler') tail.push(k);
      else if (/switch_soul/.test(k)) tail.unshift(k);
      else if (k === 'general_battle_config' || k === 'battle_config' || k === 'invite_config') mid.push(k);
      else core.push(k);
    });
    return [...core, ...mid, ...tail];
  }

  function isSwitchGroup(groupName) {
    return /switch_soul/.test(groupName);
  }

  function defaultExpanded(task, groupName, data) {
    if (task === 'Script') {
      const desktopOn = !!getFieldValue(data, 'desktop', 'enable');
      if (groupName === 'desktop') return desktopOn;
      if (groupName === 'anti_ban') return !!getFieldValue(data, 'anti_ban', 'enable');
      if (groupName === 'device') return !desktopOn;
      return false;
    }
    if (groupName === 'scheduler') return false;
    if (isSwitchGroup(groupName)) {
      return !!getFieldValue(data, groupName, 'enable') || !!getFieldValue(data, groupName, 'enable_switch_by_name');
    }
    if (groupName === 'invite_config') {
      const status = findFieldValueAny(data, 'user_status');
      return status === undefined || status === 'leader';
    }
    if (groupName === 'general_battle_config' || groupName === 'battle_config') return true;
    return true; // 任务自身核心配置默认展开
  }

  function renderSummaryTags(parts) {
    return parts.filter(Boolean).map((p) => `<span class="group-summary-item">${escapeHtml(p)}</span>`).join('');
  }

  function buildGroupSummary(groupName, fields, data) {
    if (groupName === 'scheduler') {
      const en = getFieldValue(data, 'scheduler', 'enable');
      const nextRun = formatNextRun(getFieldValue(data, 'scheduler', 'next_run'));
      const prio = getFieldValue(data, 'scheduler', 'priority');
      const succ = formatDeltaHuman(getFieldValue(data, 'scheduler', 'success_interval'));
      return renderSummaryTags([
        en ? '已启用' : '未启用',
        `下次 ${nextRun}`,
        prio !== undefined ? `优先级 ${prio}` : '',
        succ ? `间隔 ${succ}` : '',
      ]);
    }
    if (isSwitchGroup(groupName)) {
      const en = getFieldValue(data, groupName, 'enable');
      const byName = !!getFieldValue(data, groupName, 'enable_switch_by_name');
      if (!en) {
        return renderSummaryTags(byName ? ['未启用', '⚠ OCR 切换仍开启'] : ['未启用']);
      }
      if (byName) {
        const g = getFieldValue(data, groupName, 'group_name') || '未填分组';
        const tm = getFieldValue(data, groupName, 'team_name') || '未填队伍';
        return renderSummaryTags(['按名字', `${g} / ${tm}`]);
      }
      const gt = getFieldValue(data, groupName, 'switch_group_team');
      return renderSummaryTags(gt && gt !== '-1,-1' ? ['已启用', gt] : ['已启用', '待配置']);
    }
    if (groupName === 'invite_config') {
      const status = findFieldValueAny(data, 'user_status');
      if (status && status !== 'leader') return renderSummaryTags([`当前「${t(status, status)}」，仅队长生效`]);
      const n = getFieldValue(data, groupName, 'invite_number');
      const mode = getFieldValue(data, groupName, 'find_mode');
      return renderSummaryTags([n ? `邀请 ${t(n, n)}` : '', mode ? t(mode, mode) : '']);
    }
    if (groupName === 'desktop') {
      const en = getFieldValue(data, 'desktop', 'enable');
      if (!en) return renderSummaryTags(['未启用（使用模拟器）']);
      const path = getFieldValue(data, 'desktop', 'game_path');
      return renderSummaryTags(['已启用', path || '自动查找路径']);
    }
    if (groupName === 'device') {
      if (getFieldValue(data, 'desktop', 'enable')) return renderSummaryTags(['桌面模式已开启']);
      return renderSummaryTags([`${fields.length} 项`]);
    }
    if (groupName === 'anti_ban') {
      const en = getFieldValue(data, 'anti_ban', 'enable');
      if (!en) return renderSummaryTags(['未启用']);
      const s = getFieldValue(data, 'anti_ban', 'sleep_start');
      const e = getFieldValue(data, 'anti_ban', 'sleep_end');
      return renderSummaryTags(['已启用', s && e ? `睡眠 ${String(s).slice(0, 5)}–${String(e).slice(0, 5)}` : '']);
    }
    const visibleCnt = fields.filter((f) => isFieldVisible(groupName, f, data)).length;
    return renderSummaryTags([`${visibleCnt} 项`]);
  }

  function isFieldVisible(groupName, f, data) {
    // 切换御魂分组的内部依赖
    if (isSwitchGroup(groupName)) {
      if (f.name === 'enable') return false; // 已经放到卡片头部右侧
      if (!getFieldValue(data, groupName, 'enable')) return false;
      const byName = !!getFieldValue(data, groupName, 'enable_switch_by_name');
      const autoLayer = !!getFieldValue(data, groupName, 'auto_switch_soul');
      if (f.name === 'group_name' || f.name === 'team_name') return byName;
      if (f.name === 'switch_group_team') return !byName && !autoLayer;
      if (/^(ten|eleven|twelve|thirteen)_switch$/.test(f.name)) return autoLayer;
    }
    // 通用战斗分组的内部依赖
    if (groupName === 'general_battle_config' || groupName === 'battle_config') {
      const presetOn = !!getFieldValue(data, groupName, 'preset_enable') || !!getFieldValue(data, groupName, 'pre_battle_preset_enable');
      if (f.name === 'preset_group' || f.name === 'preset_team') return presetOn;
      const greenOn = !!getFieldValue(data, groupName, 'green_enable');
      if (f.name === 'green_mark' || f.name === 'green_mark_type' || f.name === 'green_mark_name') {
        if (!greenOn) return false;
        const gType = getFieldValue(data, groupName, 'green_mark_type') || 'choose';
        if (f.name === 'green_mark') return gType !== 'name';
        if (f.name === 'green_mark_name') return gType === 'name';
      }
    }
    // 桌面版关闭时隐藏子项（头部已有总开关）
    if (groupName === 'desktop') {
      if (f.name === 'enable') return false;
      return !!getFieldValue(data, 'desktop', 'enable');
    }
    // 防风控关闭时隐藏子项（头部已有总开关）
    if (groupName === 'anti_ban') {
      if (f.name === 'enable') return false;
      return !!getFieldValue(data, 'anti_ban', 'enable');
    }
    // 邀请第 2 个队友仅在 invite_number === 'two' 时显示
    if (groupName === 'invite_config' && f.name === 'friend_2') {
      return getFieldValue(data, 'invite_config', 'invite_number') === 'two';
    }
    return true;
  }

  async function openTask(task) {
    state.currentTask = task;
    state.allExpanded = false;
    state.expandedCards.clear();
    switchView('task');
    $('taskTitle').textContent = t(task, task);
    $('taskTitle').title = `${state.currentInstance} / ${task}`;
    $('taskSubtitle').textContent = '';
    $('btnExpandAll').textContent = '展开全部';
    const container = $('taskGroups');
    container.innerHTML = `<div class="page-sub">加载中...</div>`;
    try {
      const data = await api(`/${encodeURIComponent(state.currentInstance)}/${encodeURIComponent(task)}/args`);
      state.currentTaskData = data || {};
      // 初始化默认展开状态
      orderGroups(task, state.currentTaskData).forEach((g) => {
        if (defaultExpanded(task, g, state.currentTaskData)) state.expandedCards.add(g);
      });
      renderTaskPage();
    } catch (e) {
      container.innerHTML = `<div class="card"><div class="setting-row-block danger-text">加载失败：${escapeHtml(e.message)}</div></div>`;
    }
  }

  function renderTaskPage() {
    const task = state.currentTask;
    const data = state.currentTaskData || {};

    // 顶部启用开关 & 立即执行（像 Script 这种无 scheduler 的任务自动隐藏）
    const enableField = (data.scheduler || []).find((f) => f.name === 'enable');
    const hasScheduler = Array.isArray(data.scheduler) && data.scheduler.length > 0;
    $('btnRunTaskNow').style.display = hasScheduler ? '' : 'none';
    const heroWrap = $('heroEnableWrap');
    const statusBox = $('taskHeaderStatus');
    statusBox.innerHTML = '';
    if (enableField) {
      heroWrap.style.display = 'inline-flex';
      const sw = $('heroEnableSwitch');
      sw.checked = !!enableField.value;
      sw.onchange = async () => {
        const next = sw.checked;
        try {
          await saveArg(task, 'scheduler', 'enable', 'boolean', next);
          renderTaskPage();
        } catch (err) {
          sw.checked = !next;
          toast(err.message, 'err');
        }
      };
      const pill = document.createElement('span');
      pill.className = `pill ${enableField.value ? 'pill-green' : 'pill-muted'}`;
      pill.textContent = enableField.value ? '已启用' : '未启用';
      statusBox.appendChild(pill);
    } else {
      heroWrap.style.display = 'none';
    }

    const container = $('taskGroups');
    container.innerHTML = '';
    const ordered = orderGroups(task, data);
    if (!ordered.length) {
      container.innerHTML = `<div class="card"><div class="setting-row-block page-sub">该任务暂无可配置项</div></div>`;
      return;
    }

    ordered.forEach((groupName, idx) => {
      const fields = data[groupName] || [];
      const card = document.createElement('div');
      const isExpanded = state.expandedCards.has(groupName);
      const isPrimary = idx === 0 && groupName !== 'scheduler';
      const isNonLeaderInvite = groupName === 'invite_config'
        && findFieldValueAny(data, 'user_status') !== undefined
        && findFieldValueAny(data, 'user_status') !== 'leader';

      card.className = `group-card${isPrimary ? ' is-primary' : ''}${isExpanded ? '' : ' collapsed'}${isNonLeaderInvite ? ' dimmed' : ''}`;

      const header = document.createElement('div');
      header.className = 'group-header';

      const left = document.createElement('div');
      left.className = 'group-header-left';
      left.innerHTML = `
        <span class="group-title">${t(groupName, groupName)}</span>
        <span class="group-summary">${buildGroupSummary(groupName, fields, data)}</span>
      `;

      const right = document.createElement('div');
      right.className = 'group-header-right';

      // 如果该分组本身有一个 enable 开关（如御魂切换、防风控、桌面版），直接放到卡片头里！
      const headEnable = (isSwitchGroup(groupName) || groupName === 'anti_ban' || groupName === 'desktop')
        ? fields.find((f) => f.name === 'enable')
        : null;
      if (headEnable) {
        const swLbl = document.createElement('label');
        swLbl.className = 'switch';
        swLbl.innerHTML = `<input type="checkbox" ${headEnable.value ? 'checked' : ''} /><span class="slider"></span>`;
        swLbl.onclick = (e) => e.stopPropagation();
        swLbl.querySelector('input').onchange = async (e) => {
          const next = e.target.checked;
          try {
            await saveArg(task, groupName, 'enable', 'boolean', next);
            if (!next && isSwitchGroup(groupName) && getFieldValue(data, groupName, 'enable_switch_by_name')) {
              await saveArg(task, groupName, 'enable_switch_by_name', 'boolean', false);
              toast('已同时关闭「通过OCR来切换御魂预设」');
            }
            if (next) state.expandedCards.add(groupName);
            else state.expandedCards.delete(groupName);
            renderTaskPage();
          } catch (err) {
            e.target.checked = !next;
            toast(err.message, 'err');
          }
        };
        right.appendChild(swLbl);
      }

      const copyBtn = document.createElement('button');
      copyBtn.className = 'btn-subtle btn-sm group-copy-btn';
      copyBtn.textContent = '复制';
      copyBtn.title = '复制本组配置到其他实例';
      copyBtn.onclick = (e) => {
        e.stopPropagation();
        openCopyModal(task, groupName);
      };
      right.appendChild(copyBtn);

      const chev = document.createElement('span');
      chev.className = 'group-chev';
      chev.textContent = '▼';
      right.appendChild(chev);

      header.appendChild(left);
      header.appendChild(right);
      header.onclick = () => {
        if (state.expandedCards.has(groupName)) state.expandedCards.delete(groupName);
        else state.expandedCards.add(groupName);
        card.classList.toggle('collapsed');
      };

      const rowsWrap = document.createElement('div');
      rowsWrap.className = 'settings-rows';

      if (isSwitchGroup(groupName) && !getFieldValue(data, groupName, 'enable') && getFieldValue(data, groupName, 'enable_switch_by_name')) {
        const warn = document.createElement('div');
        warn.className = 'inline-note';
        warn.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;';
        const warnText = document.createElement('span');
        warnText.textContent = '检测到「通过OCR来切换御魂预设」仍为开启（OAS 后端会独立执行它，仍会进式神录尝试换御魂）。';
        const fixBtn = document.createElement('button');
        fixBtn.type = 'button';
        fixBtn.className = 'btn-subtle btn-sm';
        fixBtn.style.whiteSpace = 'nowrap';
        fixBtn.textContent = '关闭 OCR 切换';
        fixBtn.onclick = async () => {
          try {
            await saveArg(task, groupName, 'enable_switch_by_name', 'boolean', false);
            state.expandedCards.delete(groupName);
            toast('已关闭「通过OCR来切换御魂预设」');
            renderTaskPage();
          } catch (err) { toast(err.message, 'err'); }
        };
        warn.appendChild(warnText);
        warn.appendChild(fixBtn);
        rowsWrap.appendChild(warn);
      }

      if (groupName === 'general_battle_config' || groupName === 'battle_config') {
        const lockOn = !!getFieldValue(data, groupName, 'lock_team_enable');
        const presetOn = !!getFieldValue(data, groupName, 'preset_enable');
        const preBattleOn = !!getFieldValue(data, groupName, 'pre_battle_preset_enable');
        const notes = [];
        if (lockOn && presetOn) {
          notes.push('已开启「锁定阵容」，「准备阶段切换预设队伍（仅换式神）」不会生效；如需锁定阵容下换队并换御魂，请改用「战前切换队伍预设（含御魂）」。');
        } else if (lockOn) {
          notes.push('已开启「锁定阵容」，准备阶段切换预设不会生效；如需换队请使用「战前切换队伍预设（含御魂）」。');
        } else if (presetOn) {
          notes.push('提示：「准备阶段切换预设队伍（仅换式神）」不会自动切换御魂；若希望同时换式神和御魂，建议改用「战前切换队伍预设（含御魂）」。');
        }
        if (presetOn && preBattleOn) {
          notes.push('注意：「战前切换队伍预设」与「准备阶段切换预设队伍」同时开启且共用同一个预设组/队伍，通常只需开启其中一个。');
        }
        notes.forEach((msg) => {
          const note = document.createElement('div');
          note.className = 'inline-note';
          note.textContent = msg;
          rowsWrap.appendChild(note);
        });
      }

      let visibleCount = 0;
      fields.forEach((f) => {
        if (!isFieldVisible(groupName, f, data)) return;
        rowsWrap.appendChild(buildSettingRow(task, groupName, f));
        visibleCount += 1;
      });

      if (visibleCount === 0 && headEnable && !headEnable.value) {
        const empty = document.createElement('div');
        empty.className = 'setting-row empty-toggle-hint';
        empty.innerHTML = `<span class="setting-hint">当前未启用「${escapeHtml(t(groupName, groupName))}」，打开右上角开关后可展开详细设置。</span>`;
        const quickBtn = document.createElement('button');
        quickBtn.type = 'button';
        quickBtn.className = 'btn-primary btn-sm';
        quickBtn.textContent = '立即启用';
        quickBtn.onclick = async () => {
          try {
            await saveArg(task, groupName, 'enable', 'boolean', true);
            state.expandedCards.add(groupName);
            renderTaskPage();
          } catch (err) { toast(err.message, 'err'); }
        };
        empty.appendChild(quickBtn);
        rowsWrap.appendChild(empty);
      }

      card.appendChild(header);
      card.appendChild(rowsWrap);
      container.appendChild(card);
    });
  }

  function updateSwitchBadge(el, rawVal) {
    const val = String(rawVal ?? '').trim();
    if (!val || val === '-1,-1') {
      el.className = 'pill pill-muted';
      el.textContent = '不切换';
      return;
    }
    const m = val.match(/^(\d+)\s*,\s*(\d+)$/);
    if (m) {
      el.className = 'pill pill-green';
      el.textContent = `第 ${m[1]} 组 · 第 ${m[2]} 队`;
      return;
    }
    el.className = 'pill pill-warn';
    el.textContent = '格式：组,队';
  }

  function buildSettingRow(task, group, f) {
    const row = document.createElement('div');
    row.className = 'setting-row';

    let labelText = t(f.name, f.title || f.name);
    const helpRaw = f.description ? t(f.description, '') : '';
    const helpText = helpRaw && helpRaw !== f.description ? helpRaw : '';
    const isSwitchGroupField = f.name === 'switch_group_team' || /_switch$/.test(f.name) || /_group_team$/.test(f.name);
    if (isSwitchGroupField && !labelText.includes('预设') && !labelText.includes('配置')) {
      labelText = `${labelText}（预设）`;
    }

    const meta = document.createElement('div');
    meta.className = 'setting-meta';

    const line = document.createElement('div');
    line.className = 'setting-label-line';
    const lbl = document.createElement('span');
    lbl.className = 'setting-label';
    lbl.textContent = labelText;
    line.appendChild(lbl);

    let badgeEl = null;
    if (f.type === 'date_time' && isImmediateSentinel(f.value)) {
      badgeEl = document.createElement('span');
      badgeEl.className = 'pill pill-green';
      badgeEl.textContent = '立即执行';
      line.appendChild(badgeEl);
    } else if (f.type === 'time_delta') {
      const h = formatDeltaHuman(f.value);
      if (h) {
        badgeEl = document.createElement('span');
        badgeEl.className = 'pill pill-blue';
        badgeEl.textContent = h;
        line.appendChild(badgeEl);
      }
    } else if (isSwitchGroupField) {
      badgeEl = document.createElement('span');
      updateSwitchBadge(badgeEl, f.value);
      line.appendChild(badgeEl);
    }

    if (helpText) {
      const hbtn = document.createElement('button');
      hbtn.type = 'button';
      hbtn.className = 'help-btn';
      hbtn.textContent = '?';
      hbtn.title = '查看说明';
      hbtn.onclick = (e) => {
        e.stopPropagation();
        showPopover(hbtn, helpText);
      };
      line.appendChild(hbtn);
    }

    meta.appendChild(line);
    row.appendChild(meta);

    const ctrl = document.createElement('div');
    ctrl.className = 'setting-control';

    const triggerRefresh = [
      'user_status', 'pre_battle_preset_enable', 'preset_enable', 'green_enable', 'green_mark_type',
      'lock_team_enable', 'enable_switch_by_name', 'auto_switch_soul',
      'invite_number', 'enable',
    ].includes(f.name);

    const enumList = Array.isArray(f.enumEnum) ? f.enumEnum : (Array.isArray(f.enum) ? f.enum : null);

    if (f.type === 'boolean') {
      const swLbl = document.createElement('label');
      swLbl.className = 'switch';
      swLbl.innerHTML = `<input type="checkbox" ${f.value ? 'checked' : ''} /><span class="slider"></span>`;
      swLbl.querySelector('input').onchange = async (e) => {
        try {
          await saveArg(task, group, f.name, 'boolean', e.target.checked);
          if (triggerRefresh) renderTaskPage();
        } catch (err) {
          e.target.checked = !e.target.checked;
          toast(err.message, 'err');
        }
      };
      ctrl.appendChild(swLbl);
    } else if (enumList && enumList.length) {
      const shortEnough = enumList.length <= 4 && enumList.every((v) => t(String(v), String(v)).length <= 6);
      if (shortEnough) {
        const seg = document.createElement('div');
        seg.className = 'segmented';
        enumList.forEach((optVal) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = `seg-btn${String(optVal) === String(f.value) ? ' active' : ''}`;
          b.textContent = t(String(optVal), String(optVal));
          b.onclick = async () => {
            if (String(optVal) === String(f.value)) return;
            try {
              await saveArg(task, group, f.name, f.type || 'string', optVal);
              if (triggerRefresh) {
                if (f.name === 'user_status') {
                  if (optVal === 'leader') state.expandedCards.add('invite_config');
                  else state.expandedCards.delete('invite_config');
                }
                renderTaskPage();
              } else {
                seg.querySelectorAll('.seg-btn').forEach((x) => x.classList.remove('active'));
                b.classList.add('active');
              }
            } catch (err) { toast(err.message, 'err'); }
          };
          seg.appendChild(b);
        });
        ctrl.appendChild(seg);
      } else {
        const sel = document.createElement('select');
        sel.className = 'ctrl-select';
        enumList.forEach((optVal) => {
          const opt = document.createElement('option');
          opt.value = optVal;
          opt.textContent = t(String(optVal), String(optVal));
          if (String(optVal) === String(f.value)) opt.selected = true;
          sel.appendChild(opt);
        });
        sel.onchange = () => saveArg(task, group, f.name, f.type || 'string', sel.value)
          .then(() => { if (triggerRefresh) renderTaskPage(); })
          .catch((e) => toast(e.message, 'err'));
        ctrl.appendChild(sel);
      }
    } else if (f.type === 'integer') {
      const stepWrap = document.createElement('div');
      stepWrap.className = 'stepper';
      const minus = document.createElement('button');
      minus.type = 'button';
      minus.textContent = '−';
      const inp = document.createElement('input');
      inp.type = 'number';
      inp.value = f.value ?? 0;
      const plus = document.createElement('button');
      plus.type = 'button';
      plus.textContent = '+';
      const commit = (val) => {
        inp.value = val;
        saveArg(task, group, f.name, 'integer', val).catch((e) => toast(e.message, 'err'));
      };
      minus.onclick = () => commit(Math.max(0, (parseInt(inp.value, 10) || 0) - 1));
      plus.onclick = () => commit((parseInt(inp.value, 10) || 0) + 1);
      inp.onchange = () => commit(parseInt(inp.value, 10) || 0);
      stepWrap.appendChild(minus);
      stepWrap.appendChild(inp);
      stepWrap.appendChild(plus);
      ctrl.appendChild(stepWrap);
    } else if (f.type === 'date_time') {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'ctrl-input compact';
      inp.value = String(f.value || '').replace('T', ' ');
      inp.placeholder = 'YYYY-MM-DD HH:MM:SS';
      inp.onchange = () => saveArg(task, group, f.name, 'date_time', inp.value.trim())
        .then(() => renderTaskPage())
        .catch((e) => toast(e.message, 'err'));
      const nowBtn = document.createElement('button');
      nowBtn.type = 'button';
      nowBtn.className = 'btn-subtle btn-sm';
      nowBtn.textContent = '设为现在';
      nowBtn.onclick = async () => {
        const s = nowDateTimeStr();
        inp.value = s;
        await saveArg(task, group, f.name, 'date_time', s).catch((e) => toast(e.message, 'err'));
        renderTaskPage();
      };
      ctrl.appendChild(inp);
      ctrl.appendChild(nowBtn);
    } else {
      const inp = document.createElement('input');
      inp.type = f.type === 'number' ? 'number' : 'text';
      if (f.type === 'number') inp.step = 'any';
      inp.className = `ctrl-input${(f.type === 'time' || f.type === 'time_delta') ? ' time-input' : ''}`;
      inp.value = f.value ?? '';
      if (isSwitchGroupField) inp.placeholder = '组,队（如 1,2）';
      inp.onchange = () => {
        if (isSwitchGroupField && badgeEl) updateSwitchBadge(badgeEl, inp.value);
        if (f.type === 'time_delta' && badgeEl) badgeEl.textContent = formatDeltaHuman(inp.value) || inp.value;
        saveArg(task, group, f.name, f.type || 'string', inp.value).catch((e) => toast(e.message, 'err'));
      };
      ctrl.appendChild(inp);
    }

    row.appendChild(ctrl);
    return row;
  }

  function openCopyModal(task, groupName) {
    const others = state.instances.filter((x) => x !== state.currentInstance);
    if (!others.length) {
      toast('没有其他实例可复制', 'err');
      return;
    }
    const sel = document.createElement('select');
    others.forEach((n) => {
      const o = document.createElement('option');
      o.value = n;
      o.textContent = n;
      sel.appendChild(o);
    });
    openModal({
      title: groupName ? `复制分组「${t(groupName, groupName)}」到` : `复制任务「${t(task, task)}」到`,
      bodyEl: sel,
      confirmText: '复制',
      onConfirm: async () => {
        const dest = sel.value;
        const url = groupName
          ? `/config/task/group/copy?task_name=${encodeURIComponent(task)}&group_name=${encodeURIComponent(groupName)}&dest_config_name=${encodeURIComponent(dest)}&source_config_name=${encodeURIComponent(state.currentInstance)}`
          : `/config/task/copy?task_name=${encodeURIComponent(task)}&dest_config_name=${encodeURIComponent(dest)}&source_config_name=${encodeURIComponent(state.currentInstance)}`;
        const ok = await api(url, { method: 'PUT' });
        toast(ok ? `已复制到 ${dest}` : '复制失败', ok ? 'ok' : 'err');
      },
    });
  }

  function bindEvents() {
    $('btnToggleMenu').onclick = () => $('sidebar').classList.toggle('open');
    $('taskSearch').oninput = renderNav;
    $('logFilter').oninput = renderLogs;
    $('btnClearLog').onclick = () => { state.logs = []; renderLogs(); };
    $('btnSettings').onclick = () => switchView('settings');
    $('btnTheme').onclick = () => {
      applyTheme((document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark');
    };

    // Ctrl+K 快速聚焦搜索
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        $('taskSearch').focus();
      } else if (e.key === 'Escape') {
        hidePopover();
      }
    });

    $('btnExpandAll').onclick = () => {
      if (!state.currentTaskData) return;
      const keys = Object.keys(state.currentTaskData);
      state.allExpanded = !state.allExpanded;
      if (state.allExpanded) keys.forEach((k) => state.expandedCards.add(k));
      else {
        state.expandedCards.clear();
        orderGroups(state.currentTask, state.currentTaskData).forEach((g) => {
          if (defaultExpanded(state.currentTask, g, state.currentTaskData)) state.expandedCards.add(g);
        });
      }
      $('btnExpandAll').textContent = state.allExpanded ? '收起次要' : '展开全部';
      renderTaskPage();
    };

    $('instanceSelect').onchange = (e) => {
      state.currentInstance = e.target.value;
      localStorage.setItem('oas_instance', state.currentInstance);
      connectWS(state.currentInstance);
      if (state.currentView === 'task' && state.currentTask) openTask(state.currentTask);
    };

    $('btnStart').onclick = async () => {
      try { await triggerStart(); toast('已发送启动指令'); }
      catch (e) { toast(e.message, 'err'); }
    };
    $('btnStop').onclick = async () => {
      try { await triggerStop(); toast('已发送停止指令'); }
      catch (e) { toast(e.message, 'err'); }
    };

    $('btnNewInstance').onclick = async () => {
      const suggestion = await api('/config_new_name').catch(() => 'oas2');
      const inp = document.createElement('input');
      inp.value = String(suggestion).replace(/"/g, '');
      openModal({
        title: '新建实例',
        bodyEl: inp,
        confirmText: '创建',
        onConfirm: async () => {
          const name = inp.value.trim();
          if (!name) return false;
          await api(`/config_copy?file=${encodeURIComponent(name)}&template=template`, { method: 'POST' });
          await loadInstances(name);
          toast(`已创建实例 ${name}`);
        },
      });
    };

    $('btnRenameInstance').onclick = () => {
      const oldName = state.currentInstance;
      const inp = document.createElement('input');
      inp.value = oldName;
      openModal({
        title: `重命名实例 ${oldName}`,
        bodyEl: inp,
        confirmText: '保存',
        onConfirm: async () => {
          const newName = inp.value.trim();
          if (!newName || newName === oldName) return false;
          await api(`/config?old_name=${encodeURIComponent(oldName)}&new_name=${encodeURIComponent(newName)}`, { method: 'PUT' });
          await loadInstances(newName);
          toast(`已重命名为 ${newName}`);
        },
      });
    };

    $('btnDeleteInstance').onclick = () => {
      const name = state.currentInstance;
      if (state.instances.length <= 1) { toast('至少保留一个实例', 'err'); return; }
      const p = document.createElement('div');
      p.textContent = `确认删除实例「${name}」吗？此操作不可恢复。`;
      openModal({
        title: '删除实例',
        bodyEl: p,
        confirmText: '确认删除',
        onConfirm: async () => {
          await api(`/config?name=${encodeURIComponent(name)}`, { method: 'DELETE' });
          await loadInstances();
          toast(`已删除 ${name}`);
        },
      });
    };

    $('btnRunTaskNow').onclick = () => {
      if (state.currentTask) syncNextRun(state.currentTask, nowDateTimeStr()).catch((e) => toast(e.message, 'err'));
    };
    $('btnCopyTask').onclick = () => {
      if (state.currentTask) openCopyModal(state.currentTask, '');
    };
    if ($('btnNewPlaylist')) $('btnNewPlaylist').onclick = openNewPlaylistModal;

    // Settings
    $('btnCheckUpdate').onclick = async () => {
      $('updateInfoBox').textContent = '检查中...';
      try {
        const info = await api('/home/update_info');
        $('updateInfoBox').textContent = info ? JSON.stringify(info, null, 2) : '获取更新信息失败';
      } catch (e) { $('updateInfoBox').textContent = `失败：${e.message}`; }
    };
    $('btnExecUpdate').onclick = async () => {
      try { toast(String(await api('/home/execute_update'))); }
      catch (e) { toast(e.message, 'err'); }
    };
    $('btnExportDiag').onclick = async () => {
      $('diagResult').textContent = '导出中...';
      try {
        const res = await api(`/home/export_diagnostic?config_name=${encodeURIComponent(state.currentInstance)}`);
        $('diagResult').textContent = res.success ? `已导出：${res.path}` : `失败：${res.error}`;
      } catch (e) { $('diagResult').textContent = `失败：${e.message}`; }
    };
    $('btnKillServer').onclick = () => {
      const p = document.createElement('div');
      p.textContent = '确认关闭 OAS 后端服务吗？关闭后需重新双击 start_web.bat。';
      openModal({
        title: '关闭后端服务',
        bodyEl: p,
        confirmText: '确认关闭',
        onConfirm: async () => { await api('/home/kill_server'); toast('已发送关闭指令'); },
      });
    };
    $('btnNotifyTest').onclick = async () => {
      const setting = $('notifySetting').value.trim();
      const title = $('notifyTitle').value.trim();
      const content = $('notifyContent').value.trim();
      $('notifyResult').textContent = '发送中...';
      try {
        const res = await api(`/home/notify_test?setting=${encodeURIComponent(setting)}&title=${encodeURIComponent(title)}&content=${encodeURIComponent(content)}`, { method: 'POST' });
        $('notifyResult').textContent = res === true ? '发送成功' : `结果：${res}`;
      } catch (e) { $('notifyResult').textContent = `失败：${e.message}`; }
    };
    const btnNewProfile = $('btnNewProfile');
    if (btnNewProfile) btnNewProfile.onclick = () => openProfileModal(null);
    const autoSw = $('profileAutoWeekday');
    if (autoSw) {
      autoSw.onchange = async (e) => {
        const bucket = getInstanceProfileBucket();
        bucket.autoWeekday = !!e.target.checked;
        if (bucket.autoWeekday) bucket.lastAutoDate = '';
        try {
          await persistProfiles();
          if (bucket.autoWeekday) await maybeAutoSwitchProfile();
          else renderProfiles();
          toast(bucket.autoWeekday ? '已开启按星期自动切换' : '已关闭按星期自动切换');
        } catch (err) {
          e.target.checked = !e.target.checked;
          toast(err.message, 'err');
        }
      };
    }
    // 跨午夜自动检查一次（每 60 秒）
    setInterval(() => { maybeAutoSwitchProfile().catch(() => {}); }, 60000);
  }

  async function init() {
    applyTheme(localStorage.getItem('oas_theme') || 'dark');
    bindEvents();
    try {
      await discoverApiBase();
      await loadI18n();
      await loadMenu();
      await loadInstances();
    } catch (e) {
      toast(`初始化失败：${e.message}`, 'err');
      setWsStatus(false, '后端连接失败');
    }
  }

  init();
})();
