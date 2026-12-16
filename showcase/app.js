(() => {
  const root = document.documentElement;

  // ---------- Theme toggle ----------
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const stored = localStorage.getItem('showcase-theme');
  if (stored === 'day' || stored === 'night') root.setAttribute('data-theme', stored);
  const applyThemeUI = () => {
    const isDay = root.getAttribute('data-theme') === 'day';
    themeToggle.setAttribute('aria-pressed', String(isDay));
    themeToggle.setAttribute('aria-label', isDay ? 'Switch to Steampunk Night theme' : 'Switch to Daylight Paper theme');
    themeLabel.textContent = isDay ? 'Daylight Paper' : 'Steampunk Night';
  };
  applyThemeUI();
  themeToggle.addEventListener('click', () => {
    const isDay = root.getAttribute('data-theme') === 'day';
    const next = isDay ? 'night' : 'day';
    root.setAttribute('data-theme', next);
    localStorage.setItem('showcase-theme', next);
    applyThemeUI();
  });

  // ---------- Toast / clipboard ----------
  const toast = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  };
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (err) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta); return ok;
    }
  };
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.copy-btn');
    if (!btn) return;
    const text = btn.getAttribute('data-copy') || '';
    const ok = await copyText(text);
    if (ok) { const o = btn.textContent; btn.textContent = 'Copied'; btn.classList.add('is-copied'); showToast('Copied: ' + text); setTimeout(() => { btn.textContent = o; btn.classList.remove('is-copied'); }, 1800); }
    else showToast('Copy failed — select the command manually');
  });

  // ---------- Catalogue data ----------
  const BRAND = {
    'steampunk-glass': { label: 'Steampunk Glass', swatches: ['#c9a227', '#1f2a44', '#3fa7a0', '#f3e9d2'] },
    'executive-minimal': { label: 'Executive Slate', swatches: ['#1b2430', '#31445c', '#c8cdd4', '#e8b34b'] },
    'neon-launch': { label: 'Kinetic Launch', swatches: ['#0d1117', '#ff2e88', '#00e5ff', '#c6ff4d'] },
    'aurora-zen': { label: 'Aurora Silk', swatches: ['#071c2c', '#4ade80', '#a78bfa', '#38bdf8'] },
    'daylight-editorial': { label: 'Daylight Editorial', swatches: ['#f4efe6', '#1f2937', '#c9a227', '#3fa7a0'] },
  };
  const MUSIC = {
    'steampunk-gqom-pulse': { label: 'Steampunk GQOM Pulse', prompt: 'Anthracite brass band, gqom-inflected pulse, 84 BPM, key of D minor, cinematic underscore', bpm: 84, key: 'D minor', negative: 'no vocals, no EDM drops, no harsh synths', ducking: '-16.5 dB stereo auto-duck, 1.2s attack, 0.4s release, sidechain on speech' },
    'executive-minimal-pulse': { label: 'Executive Minimal Pulse', prompt: 'Minimal premium pulse, warm felt piano + low sub, 72 BPM, key of C major, confident executive underscore', bpm: 72, key: 'C major', negative: 'no percussive fills, no bright synths', ducking: '-16.5 dB stereo auto-duck, 1.0s attack, 0.5s release' },
    'kinetic-feature-launch': { label: 'Kinetic Feature Launch', prompt: 'Bright kinetic launch stinger, rising brass + glitch accents, 120 BPM, key of E major, energetic launch hook', bpm: 120, key: 'E major', negative: 'no ballads, no low-end mud', ducking: '-16.5 dB stereo auto-duck, 0.8s attack, 0.35s release' },
    'character-afrotech-cinema': { label: 'Character Afrotech Cinema', prompt: 'Afrotech-inflected cinema groove, percussive brass + playful bass, 96 BPM, key of F# minor, character-driven music video', bpm: 96, key: 'F# minor', negative: 'no generic pop, no flat synth pads', ducking: '-16.5 dB stereo auto-duck, 1.1s attack, 0.45s release' },
    'aurora-relaxing-flow': { label: 'Aurora Relaxing Flow', prompt: 'Soft aurora pad, slow harmonic flow, 58 BPM, key of A major, meditative relaxing visualizer bed', bpm: 58, key: 'A major', negative: 'no harsh transients, no tempo changes', ducking: '-16.5 dB stereo auto-duck, 1.4s attack, 0.6s release' },
  };
  const VIDEOS = [
    { id: 'gas-city-tutor', title: 'Gas City Tutor v3.1 — Precision Brass Conveyor Promo', file: './videos/gas-city-tutor-promo.mp4', duration: '0:54', durSec: 54, category: 'Onboarding & Education', theme: 'steampunk-glass', music: 'steampunk-gqom-pulse', poster: './brand/tutor-v3-ui.jpg', featured: true, problem: 'New adopters need a fast, confident tour of Gas City without wading through launch docs.', tags: ['tutor', 'onboarding', 'promo', 'conveyor'], script: 'Act 1: the conveyor awakens. Act 2: poles and polecats align. Act 3: the team ships.', benefits: ['Faster onboarding', 'Clear mental model', 'One-command start'], process: ['Explain architecture', 'Show live conveyor', 'Prove the outcome'], chapters: [['0:00', 0], ['0:12', 12], ['0:28', 28], ['0:42', 42]], resources: ['https://gas-city-tutor.ralph-behnke91.workers.dev', 'https://github.com/behnker/Gas_City_Tutor'] },
    { id: 'gc-free-router', title: 'GC FreeRouter v2.2 — $0 Zero-Train Dispatch Cockpit', file: './videos/freerouter-explainer.mp4', duration: '1:01', durSec: 61, category: 'Cost & Privacy Architecture', theme: 'steampunk-glass', music: 'steampunk-gqom-pulse', poster: './brand/freerouter-v2-cockpit.jpg', featured: true, problem: 'Teams fear paying for or leaking prompts; routing needs to be free and zero-train.', tags: ['freerouter', 'privacy', 'zero-train', 'cost'], script: 'Act 1: the cockpit. Act 2: route the task. Act 3: zero training, zero cost.', benefits: ['$0 routing', 'Zero training', 'Privacy by default'], process: ['Map provider rings', 'Route by privacy tier', 'Show the $0 total'], chapters: [['0:00', 0], ['0:15', 15], ['0:34', 34], ['0:48', 48]], resources: ['https://github.com/behnker/gc-free-router', 'https://gas-city-tutor.ralph-behnke91.workers.dev'] },
    { id: 'nexite-briefing', title: 'Gas City for Nexite.io — Executive Outcome Briefing', file: './videos/nexite-ceo-gas-city-intro.mp4', duration: '1:10', durSec: 70, category: 'Executive Briefing', theme: 'executive-minimal', music: 'executive-minimal-pulse', poster: './brand/tutor-v3-ui.jpg', featured: true, problem: 'Non-technical leadership needs the executive outcome — physical-retail funnel intelligence → software delivery outcomes.', tags: ['executive', 'briefing', 'nexite', 'retail'], script: 'Act 1: the physical retail funnel. Act 2: how Gas City delivers outcomes. Act 3: the day-to-day team experience.', benefits: ['Exec-ready narrative', 'Outcome-focused', 'Team experience proof'], process: ['Frame the outcome', 'Contrast lone agents', 'Show team flow'], chapters: [['0:00', 0], ['0:20', 20], ['0:45', 45]], resources: ['https://github.com/behnker/Free-Tier-Coding'] },
    { id: 'launch-film', title: 'Launch Film — FreeRouter v2.2 LLM Dream Teams & Activity Packs', file: './videos/marketing-launch-dream-teams.mp4', duration: '0:45', durSec: 45, category: 'Marketing & Product Launch', theme: 'neon-launch', music: 'kinetic-feature-launch', poster: './brand/freerouter-v2-cockpit.jpg', featured: true, problem: 'A new feature needs a punchy launch film that lands the dream-team value proposition.', tags: ['launch', 'marketing', 'dream-teams', 'activity-packs'], script: 'Act 1: the launch hook. Act 2: the dream team. Act 3: activity packs ship.', benefits: ['Punchy launch hook', 'Value-first framing', 'One-takeaway landing'], process: ['Hook', 'Dream team', 'Launch landing'], chapters: [['0:00', 0], ['0:14', 14], ['0:30', 30]], resources: ['https://github.com/behnker/gc-free-router'] },
    { id: 'character-music-video', title: 'Pistons & Brass — Animated & Real-Life Character Music Video', file: './videos/character-music-video.mp4', duration: '0:37', durSec: 37, category: 'Music Video (Character)', theme: 'steampunk-glass', music: 'character-afrotech-cinema', poster: './brand/characters.jpg', featured: true, problem: 'Character-driven content needs consistent start/end-frame anchors and beat-locked motion.', tags: ['character', 'music-video', 'animated', 'real-life'], script: 'Act 1: the piston character awakens. Act 2: rhythm locks in. Act 3: engine roars.', benefits: ['Anchor consistency', 'Beat-locked motion', 'Music-video polish'], process: ['Character anchor', 'Beat-lock camera', 'Land the laugh'], chapters: [['0:00', 0], ['0:12', 12], ['0:24', 24]], resources: ['https://github.com/behnker/Free-Tier-Coding'] },
    { id: 'relaxing-visualizer', title: 'Aurora Silk — Beat-Synced Relaxing Abstract Music Visualizer', file: './videos/relaxing-music-visualizer.mp4', duration: '0:45', durSec: 45, category: 'Music Video (Abstract Reactive)', theme: 'aurora-zen', music: 'aurora-relaxing-flow', poster: './brand/lexicon.jpg', featured: true, problem: 'Meditative music needs a synced abstract visualizer that scales calm → energy.', tags: ['abstract', 'reactive', 'relaxing', 'aurora'], script: 'Act 1: stillness. Act 2: gentle breathing. Act 3: flow.', benefits: ['Synced to beat', 'Calm-to-energetic range', 'Recordable WebM'], process: ['Stillness', 'Breathing', 'Flow'], chapters: [['0:00', 0], ['0:15', 15], ['0:30', 30]], resources: ['https://github.com/behnker/Free-Tier-Coding'] },
  ];
  const CATEGORIES = ['All', 'Executive Briefing', 'Onboarding & Education', 'Cost & Privacy Architecture', 'Marketing & Product Launch', 'Music Video (Character)', 'Music Video (Abstract Reactive)'];
  const THEME_FILTERS = [{ v: 'all', label: 'All Themes' }, ...Object.entries(BRAND).map(([k, b]) => ({ v: k, label: b.label }))];
  const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const BLUEPRINT_THEMES = Object.keys(BRAND);
  const blueprintSlots = [];
  for (let i = 0; i < 94; i++) {
    const n = i + 7;
    const theme = BLUEPRINT_THEMES[i % BLUEPRINT_THEMES.length];
    const musicKey = Object.keys(MUSIC)[i % Object.keys(MUSIC).length];
    blueprintSlots.push({
      id: 'bp-' + n, title: `Blueprint Slot ${n} — ${['Intro', 'Transition', 'Outro', 'Still', 'Teaser', 'Recap'][i % 6]} Variant`, file: null, duration: '0:38', durSec: 38, category: CATEGORIES[1 + (i % 6)], theme, music: musicKey, poster: './brand/lexicon.jpg', featured: false, blueprint: true, problem: 'Placeholder — ready to render.', tags: ['blueprint', 'slot'], script: '(Blueprint slot — narration pending.)', benefits: ['Slot ready'], process: ['Render pending'], chapters: [['0:00', 0]], resources: [],
    });
  }

  // ---------- State ----------
  const state = { query: '', category: 'All', theme: 'all', sort: 'featured', pageSize: 12, page: 1, scaleMode: false, selectedId: VIDEOS[0].id, inspectorTab: 'overview' };

  const stageVideo = document.getElementById('stageVideo');
  const stageMeta = document.getElementById('stageMeta');
  const chapterBar = document.getElementById('chapterBar');
  const videoGrid = document.getElementById('videoGrid');
  const resultCounter = document.getElementById('resultCounter');
  const pagination = document.getElementById('pagination');
  const categoryPills = document.getElementById('categoryPills');
  const themePills = document.getElementById('themePills');
  const inspectorTitle = document.getElementById('inspectorTitle');
  const inspectorBody = document.getElementById('inspectorBody');

  // ---------- Render pills ----------
  CATEGORIES.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pill' + (c === 'All' ? ' is-active' : ''); b.dataset.category = c; b.textContent = c;
    b.addEventListener('click', () => { state.category = c; state.page = 1; renderCatalogue(); });
    categoryPills.appendChild(b);
  });
  THEME_FILTERS.forEach((t) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pill' + (t.v === 'all' ? ' is-active' : ''); b.dataset.theme = t.v; b.textContent = t.label;
    b.addEventListener('click', () => { state.theme = t.v; state.page = 1; renderCatalogue(); });
    themePills.appendChild(b);
  });

  // ---------- Filtering / sorting / pagination ----------
  const matches = (v) => {
    if (state.category !== 'All' && v.category !== state.category) return false;
    if (state.theme !== 'all' && v.theme !== state.theme) return false;
    if (state.query) {
      const q = state.query.toLowerCase();
      const hay = [v.title, v.problem, v.script, MUSIC[v.music]?.prompt, v.category, BRAND[v.theme]?.label, ...(v.tags || [])].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  };
  const pool = () => (state.scaleMode ? [...VIDEOS, ...blueprintSlots] : VIDEOS);
  const getFiltered = () => {
    let list = pool().filter(matches);
    if (state.sort === 'newest') list = [...list].sort((a, b) => (b.featured - a.featured) || b.durSec - a.durSec);
    else if (state.sort === 'shortest') list = [...list].sort((a, b) => a.durSec - b.durSec);
    else if (state.sort === 'az') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    else list = [...list].sort((a, b) => (b.featured - a.featured));
    return list;
  };

  const renderCatalogue = () => {
    const list = getFiltered();
    const total = list.length;
    const pages = Math.max(1, Math.ceil(total / state.pageSize));
    if (state.page > pages) state.page = pages;
    const start = (state.page - 1) * state.pageSize;
    const pageList = list.slice(start, start + state.pageSize);
    resultCounter.textContent = `Showing ${total === 0 ? 0 : start + 1}–${Math.min(start + state.pageSize, total)} of ${total} videos`;
    videoGrid.innerHTML = '';
    pageList.forEach((v) => {
      const card = document.createElement('article');
      card.className = 'video-card glass-panel' + (v.blueprint ? ' blueprint' : '') + (v.id === state.selectedId ? ' is-active' : '');
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      const poster = v.poster || './brand/lexicon.jpg';
      card.innerHTML = `
        <div class="card-thumb">${v.file ? `<video src="${v.file}" muted preload="metadata" poster="${poster}"></video>` : `<img src="${poster}" alt="" loading="lazy" />`}<span class="card-badge">${v.blueprint ? 'Blueprint' : '1080p HD'}</span></div>
        <div class="card-body">
          <h3 class="card-title">${v.title}</h3>
          <div class="card-meta">
            <span class="meta-pill">${v.duration}</span>
            <span class="meta-pill">${v.category}</span>
            <span class="meta-pill">${BRAND[v.theme]?.label || v.theme}</span>
          </div>
          <div class="card-tags">${(v.tags || []).map((t) => `<span class="card-tag">${t}</span>`).join('')}</div>
        </div>`;
      const select = () => { state.selectedId = v.id; loadStage(v); renderCatalogue(); };
      card.addEventListener('click', select);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); } });
      videoGrid.appendChild(card);
    });
    pagination.innerHTML = '';
    const mk = (label, page, disabled) => {
      const b = document.createElement('button');
      b.className = 'page-btn'; b.textContent = label; b.disabled = disabled;
      b.addEventListener('click', () => { state.page = page; renderCatalogue(); });
      return b;
    };
    if (pages > 1) {
      pagination.appendChild(mk('Prev', state.page - 1, state.page <= 1));
      for (let p = 1; p <= pages; p++) {
        const b = document.createElement('button');
        b.className = 'page-btn' + (p === state.page ? ' is-active' : ''); b.textContent = String(p);
        b.addEventListener('click', () => { state.page = p; renderCatalogue(); });
        pagination.appendChild(b);
      }
      pagination.appendChild(mk('Next', state.page + 1, state.page >= pages));
    }
    document.querySelectorAll('#categoryPills .pill').forEach((p) => p.classList.toggle('is-active', p.dataset.category === state.category));
    document.querySelectorAll('#themePills .pill').forEach((p) => p.classList.toggle('is-active', p.dataset.theme === state.theme));
  };

  // ---------- Stage ----------
  const chapterTime = (btn, v) => {
    const time = parseFloat(btn.getAttribute('data-time'));
    const sourceEl = stageVideo.querySelector('source');
    if (!stageVideo.getAttribute('src') && !(sourceEl && sourceEl.getAttribute('src'))) return;
    const activate = () => { stageVideo.currentTime = time; const p = stageVideo.play(); if (p && p.catch) p.catch(() => {}); };
    if (stageVideo.readyState >= 1) activate();
    else stageVideo.addEventListener('loadedmetadata', activate, { once: true });
    chapterBar.querySelectorAll('.chapter-btn').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
  };
  const loadStage = (v) => {
    const src = v.file;
    const source = stageVideo.querySelector('source');
    if (src) {
      source.src = src;
      stageVideo.poster = v.poster || '';
      stageVideo.load();
    } else {
      source.removeAttribute('src');
      stageVideo.poster = v.poster || '';
      stageVideo.load();
    }
    chapterBar.innerHTML = '';
    (v.chapters || []).forEach(([label, t]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chapter-btn'; b.textContent = label; b.dataset.time = String(t);
      if (src) b.addEventListener('click', () => chapterTime(b, v));
      else b.disabled = true;
      chapterBar.appendChild(b);
    });
    stageMeta.innerHTML = `<div class="meta-pill">${v.category}</div><div class="meta-pill">${v.duration}</div><div class="meta-pill">${BRAND[v.theme]?.label || v.theme}</div><div class="meta-pill">${MUSIC[v.music]?.label || v.music}</div>`;
    renderInspector(v);
  };

  // ---------- Inspector ----------
  const inspectorTabs = document.querySelectorAll('.inspector-tab');
  inspectorTabs.forEach((t) => t.addEventListener('click', () => {
    state.inspectorTab = t.dataset.tab;
    inspectorTabs.forEach((x) => x.classList.toggle('is-active', x === t));
    const v = pool().find((x) => x.id === state.selectedId);
    if (v) renderInspector(v);
  }));

  const resourcesLinks = (v) => {
    const links = ['https://gas-city-tutor.ralph-behnke91.workers.dev', 'https://github.com/behnker/Gas_City_Tutor', 'https://github.com/behnker/gc-free-router', 'https://github.com/behnker/Free-Tier-Coding'];
    return `<div class="resource-links">${links.map((l) => `<a class="link-btn" href="${l}" target="_blank" rel="noopener">${l}</a>`).join('')}</div>
      <div class="copy-row">
        <button class="btn btn-gold copy-btn" data-copy="gc import add https://github.com/behnker/Gas_City_Tutor">Copy: gc import add Gas_City_Tutor</button>
        <button class="btn btn-ghost copy-btn" data-copy="gc import add https://github.com/behnker/gc-free-router">Copy: gc import add gc-free-router</button>
      </div>`;
  };
  const musicPanel = (v) => {
    const m = MUSIC[v.music]; const b = BRAND[v.theme];
    return `<div class="palette-row">${b.swatches.map((s) => `<span class="palette-swatch" style="background:${s}" title="${s}"></span>`).join('')}</div>
      <p><strong>${BRAND[v.theme]?.label}</strong> · ${MUSIC[v.music]?.label}</p>
      <div class="copy-row"><button class="btn btn-gold copy-btn" data-copy="${(m?.prompt || '').replace(/"/g, '&quot;')}">Copy Suno Prompt</button></div>
      <ul><li>BPM: ${m?.bpm ?? '—'}</li><li>Key: ${m?.key ?? '—'}</li><li>Negative tags: ${m?.negative ?? '—'}</li><li>Ducking: ${m?.ducking ?? '—'}</li></ul>`;
  };
  const scriptPanel = (v) => {
    const key = 'ftc-script-' + v.id;
    const storedScript = localStorage.getItem(key);
    const notes = localStorage.getItem('ftc-notes-' + v.id) || '';
    const status = localStorage.getItem('ftc-status-' + v.id) || 'Approved';
    const script = storedScript ?? v.script;
    const flag = status !== 'Approved';
    return `<p>Current status: <strong class="status-pill ${flag ? 'is-flagged' : 'is-approved'}">${status}</strong></p>
      <textarea class="script-editor" id="scriptEditor" rows="5">${script.replace(/</g, '&lt;')}</textarea>
      <textarea class="script-editor" id="notesEditor" rows="3" placeholder="Review notes…">${notes.replace(/</g, '&lt;')}</textarea>
      <div class="script-actions">
        <button class="btn btn-gold" id="saveScript">Save Script &amp; Notes</button>
        <button class="btn btn-ghost" id="flagScript">${flag ? 'Re-approve Script' : 'Flag Script for Human Review'}</button>
        <button class="btn btn-ghost copy-btn" data-copy="node scripts/script-review.mjs update ${v.id} --script \"${encodeURIComponent(script).replace(/%/g, '%')}\"">Copy CLI Update Command</button>
      </div>`;
  };
  const overviewPanel = (v) => `
    <p><strong>Problem it solves:</strong> ${v.problem}</p>
    <h4>Process steps</h4><ul>${(v.process || []).map((p) => `<li>${p}</li>`).join('')}</ul>
    <h4>Benefits delivered</h4><ul>${(v.benefits || []).map((b) => `<li>${b}</li>`).join('')}</ul>
    <h4>Chapters</h4><div class="chapter-bar">${(v.chapters || []).map(([l, t]) => `<span class="chapter-btn" data-time="${t}">${l}</span>`).join('')}</div>`;
  const renderInspector = (v) => {
    inspectorTitle.textContent = v.title;
    if (state.inspectorTab === 'overview') inspectorBody.innerHTML = overviewPanel(v);
    else if (state.inspectorTab === 'resources') inspectorBody.innerHTML = resourcesLinks(v);
    else if (state.inspectorTab === 'script') inspectorBody.innerHTML = scriptPanel(v);
    else if (state.inspectorTab === 'music') inspectorBody.innerHTML = musicPanel(v);
    wireScriptPanel(v);
  };
  const wireScriptPanel = (v) => {
    const editor = document.getElementById('scriptEditor');
    const notes = document.getElementById('notesEditor');
    const save = document.getElementById('saveScript');
    const flag = document.getElementById('flagScript');
    if (save) save.addEventListener('click', () => {
      localStorage.setItem('ftc-script-' + v.id, editor.value);
      localStorage.setItem('ftc-notes-' + v.id, notes.value);
      showToast('Script & notes saved locally');
      renderInspector(v);
    });
    if (flag) flag.addEventListener('click', () => {
      const key = 'ftc-status-' + v.id;
      const cur = localStorage.getItem(key) || 'Approved';
      localStorage.setItem(key, cur === 'Approved' ? 'Flagged for Human Review' : 'Approved');
      showToast('Status: ' + (cur === 'Approved' ? 'Flagged for Human Review' : 'Approved'));
      renderInspector(v);
    });
  };

  // ---------- Controls ----------
  document.getElementById('videoSearch').addEventListener('input', (e) => { state.query = e.target.value; state.page = 1; renderCatalogue(); });
  document.getElementById('sortSelect').addEventListener('change', (e) => { state.sort = e.target.value; state.page = 1; renderCatalogue(); });
  document.getElementById('pageSize').addEventListener('change', (e) => { state.pageSize = parseInt(e.target.value, 10); state.page = 1; renderCatalogue(); });
  const toggleBtn = document.getElementById('toggle100Mode');
  toggleBtn.addEventListener('click', () => {
    state.scaleMode = !state.scaleMode;
    toggleBtn.textContent = state.scaleMode ? 'Exit 100-Video Scale Mode (6 rendered)' : 'Load 100-Video Catalogue Scale Mode';
    toggleBtn.classList.toggle('btn-gold', state.scaleMode);
    toggleBtn.classList.toggle('btn-ghost', !state.scaleMode);
    state.page = 1; renderCatalogue();
  });

  // ---------- Studio 1: Beat Visualizer ----------
  const canvas = document.getElementById('vizCanvas');
  const ctx = canvas.getContext('2d');
  const vizState = document.getElementById('vizState');
  const vizBpm = document.getElementById('vizBpm');
  const bassSlider = document.getElementById('bassSlider'); const bassVal = document.getElementById('bassVal');
  const flowSlider = document.getElementById('flowSlider'); const flowVal = document.getElementById('flowVal');
  const glowSlider = document.getElementById('glowSlider'); const glowVal = document.getElementById('glowVal');
  const densitySlider = document.getElementById('densitySlider'); const densityVal = document.getElementById('densityVal');
  const geometrySelect = document.getElementById('geometrySelect');
  const paletteSelect = document.getElementById('paletteSelect');
  const syncBtn = document.getElementById('syncVideo');
  const recordBtn = document.getElementById('recordBtn');
  const copyPropsBtn = document.getElementById('copyProps');
  const startSynthBtn = document.getElementById('startSynth');
  const stopSynthBtn = document.getElementById('stopSynth');
  const audioFile = document.getElementById('audioFile');

  const viz = { audioCtx: null, analyser: null, source: null, synthNodes: null, mediaSrc: null, running: false, frame: null, t0: performance.now(), energy: 0, bpm: 84, palette: 'aurora-zen', geometry: 'ribbons' };
  const updateSliderLabels = () => {
    bassVal.textContent = bassSlider.value + '%';
    flowVal.textContent = (flowSlider.value / 100).toFixed(1) + 'x';
    glowVal.textContent = glowSlider.value + '%';
    densityVal.textContent = densitySlider.value;
  };
  [bassSlider, flowSlider, glowSlider, densitySlider].forEach((s) => s.addEventListener('input', updateSliderLabels));
  geometrySelect.addEventListener('change', () => viz.geometry = geometrySelect.value);
  paletteSelect.addEventListener('change', () => viz.palette = paletteSelect.value);
  updateSliderLabels();

  const paletteColors = () => {
    const p = {
      'aurora-zen': ['#4ade80', '#a78bfa', '#38bdf8', '#071c2c'],
      'steampunk-glass': ['#c9a227', '#3fa7a0', '#1f2a44', '#f3e9d2'],
      'executive-minimal': ['#c8cdd4', '#e8b34b', '#31445c', '#1b2430'],
      'neon-launch': ['#ff2e88', '#00e5ff', '#c6ff4d', '#0d1117'],
      'daylight-editorial': ['#1f2937', '#c9a227', '#3fa7a0', '#f4efe6'],
    };
    const c = p[viz.palette] || p['aurora-zen'];
    return { a: c[0], b: c[1], c: c[2], bg: c[3] };
  };

  const ensureAudio = () => {
    if (viz.audioCtx) return viz.audioCtx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    viz.audioCtx = new Ctx();
    viz.analyser = viz.audioCtx.createAnalyser();
    viz.analyser.fftSize = 256;
    viz.analyser.smoothingTimeConstant = 0.82;
    viz.analyser.connect(viz.audioCtx.destination);
    return viz.audioCtx;
  };

  const startSynth = () => {
    const ac = ensureAudio();
    if (ac.state === 'suspended') ac.resume();
    stopSource();
    const gain = ac.createGain(); gain.gain.value = 0.18; gain.connect(viz.analyser);
    const now = ac.currentTime;
    // Warm ambient chords (Cmaj7-ish + fifth)
    const notes = [130.81, 164.81, 196.00, 246.94];
    const oscs = notes.map((f, i) => {
      const o = ac.createOscillator(); o.type = i < 2 ? 'sine' : 'triangle'; o.frequency.value = f;
      const g = ac.createGain(); g.gain.value = 0.18 / (i + 1);
      o.connect(g); g.connect(gain); o.start();
      return { o, g };
    });
    // Sub-bass pulse at 84 BPM
    const sub = ac.createOscillator(); sub.type = 'sine'; sub.frequency.value = 55;
    const subGain = ac.createGain(); subGain.gain.value = 0.0; sub.connect(subGain); subGain.connect(gain); sub.start();
    const pulse = () => {
      if (!viz.synthNodes) return;
      const t = ac.currentTime;
      subGain.gain.cancelScheduledValues(t);
      subGain.gain.setValueAtTime(0.55, t);
      subGain.gain.exponentialRampToValueAtTime(0.05, t + 0.45);
      setTimeout(pulse, 60000 / viz.bpm);
    };
    viz.synthNodes = { oscs, sub, subGain, gain };
    pulse();
    vizState.textContent = 'synth loop live';
    vizBpm.textContent = viz.bpm + ' BPM';
    startVizLoop();
  };
  const stopSynth = () => { stopSource(); stopVizLoop(); vizState.textContent = 'idle'; };
  const stopSource = () => {
    if (viz.synthNodes) {
      viz.synthNodes.oscs.forEach((n) => { try { n.o.stop(); } catch (e) {} });
      try { viz.synthNodes.sub.stop(); } catch (e) {}
      try { viz.synthNodes.gain.disconnect(); } catch (e) {}
      viz.synthNodes = null;
    }
    if (viz.mediaSrc) { try { viz.mediaSrc.disconnect(); } catch (e) {} viz.mediaSrc = null; }
    if (viz.source) { try { viz.source.stop(); } catch (e) {} try { viz.source.disconnect(); } catch (e) {} viz.source = null; }
  };
  const startVizLoop = () => {
    if (viz.running) return;
    viz.running = true; viz.t0 = performance.now();
    const loop = () => {
      if (!viz.running) return;
      const buf = new Uint8Array(viz.analyser.frequencyBinCount);
      viz.analyser.getByteFrequencyData(buf);
      let sum = 0; for (let i = 0; i < 16; i++) sum += buf[i];
      viz.energy = sum / 16 / 255;
      drawViz();
      viz.frame = requestAnimationFrame(loop);
    };
    viz.frame = requestAnimationFrame(loop);
  };
  const stopVizLoop = () => { viz.running = false; if (viz.frame) cancelAnimationFrame(viz.frame); viz.frame = null; };

  audioFile.addEventListener('change', async () => {
    const file = audioFile.files && audioFile.files[0];
    if (!file) return;
    const ac = ensureAudio();
    stopSynth(); stopSource();
    const buf = await file.arrayBuffer();
    const audioBuf = await ac.decodeAudioData(buf);
    const src = ac.createBufferSource(); src.buffer = audioBuf; src.loop = true;
    src.connect(viz.analyser); src.start();
    viz.source = src;
    vizState.textContent = 'file loaded: ' + file.name;
    startVizLoop();
  });

  syncBtn.addEventListener('click', () => {
    const ac = ensureAudio();
    if (ac.state === 'suspended') ac.resume();
    stopSynth(); stopSource();
    try {
      const src = ac.createMediaElementSource(stageVideo);
      src.connect(viz.analyser);
      viz.mediaSrc = src;
      stageVideo.muted = false;
      if (stageVideo.paused) stageVideo.play().catch(() => {});
      vizState.textContent = 'synced to stage video';
      startVizLoop();
    } catch (err) {
      vizState.textContent = 'sync unavailable — use synth or file';
      showToast('Media-element sync unavailable: ' + err.message);
    }
  });

  const drawViz = () => {
    const w = canvas.width, h = canvas.height;
    const { a, b, c, bg } = paletteColors();
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    const bass = (bassSlider.value / 100);
    const flow = flowSlider.value / 100;
    const glow = glowSlider.value / 100;
    const density = parseInt(densitySlider.value, 10);
    const t = (performance.now() - viz.t0) / 1000;
    const pulse = 1 + viz.energy * 2.2 * bass;
    const glowBlur = 8 + glow * 40;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.shadowBlur = glowBlur; ctx.shadowColor = a;
    if (viz.geometry === 'ribbons') {
      const lines = Math.max(3, Math.floor(density / 8));
      for (let i = 0; i < lines; i++) {
        const y0 = h * (0.15 + 0.7 * (i / Math.max(1, lines - 1)));
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const y = y0 + Math.sin(x * 0.012 + t * flow * (1.2 + i * 0.18) + i * 1.7) * (40 + viz.energy * 90 * bass) + Math.sin(x * 0.02 + t * flow * 2.1) * 20;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 2 ? b : a; ctx.lineWidth = 2 + glow * 3; ctx.globalAlpha = 0.55; ctx.stroke();
      }
    } else if (viz.geometry === 'mandala') {
      const cx = w / 2, cy = h / 2;
      const rings = Math.max(4, Math.floor(density / 10));
      for (let i = rings; i > 0; i--) {
        const r = (i / rings) * (Math.min(w, h) * 0.45) * pulse;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = i % 3 === 0 ? a : i % 3 === 1 ? b : c; ctx.lineWidth = 1.5 + glow * 3; ctx.globalAlpha = 0.5; ctx.stroke();
      }
      const petals = Math.max(6, Math.floor(density / 3));
      for (let i = 0; i < petals; i++) {
        const ang = (i / petals) * Math.PI * 2 + t * flow * 0.6;
        const rr = (Math.min(w, h) * 0.3) * pulse;
        ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, 6 + glow * 14 * viz.energy, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 ? a : b; ctx.globalAlpha = 0.6; ctx.fill();
      }
    } else {
      const cx = w / 2, cy = h / 2;
      const rings = Math.max(5, Math.floor(density / 8));
      for (let i = 0; i < rings; i++) {
        const baseR = (Math.min(w, h) * 0.08) * (i + 1);
        const r = baseR * (1 + viz.energy * 0.5 * bass * Math.sin(t * flow * 3 + i));
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = i % 2 ? a : b; ctx.lineWidth = 2 + glow * 3; ctx.globalAlpha = 0.55; ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(cx, cy, 12 + viz.energy * 30 * bass, 0, Math.PI * 2);
      ctx.fillStyle = a; ctx.globalAlpha = 0.9; ctx.fill();
    }
    ctx.restore();
    vizBpm.textContent = viz.bpm + ' BPM';
  };

  startSynthBtn.addEventListener('click', startSynth);
  stopSynthBtn.addEventListener('click', stopSynth);
  document.querySelectorAll('.preset-btn').forEach((btn) => btn.addEventListener('click', () => {
    const p = btn.dataset.preset;
    if (p === 'diw') { bassSlider.value = 25; flowSlider.value = 30; glowSlider.value = 20; densitySlider.value = 16; }
    else if (p === 'balanced') { bassSlider.value = 85; flowSlider.value = 60; glowSlider.value = 55; densitySlider.value = 48; }
    else if (p === 'dialup') { bassSlider.value = 165; flowSlider.value = 160; glowSlider.value = 90; densitySlider.value = 88; }
    updateSliderLabels(); showToast('Preset applied: ' + p);
  }));
  recordBtn.addEventListener('click', () => {
    const stream = canvas.captureStream(30);
    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
    const rec = new MediaRecorder(stream, { mimeType: mime });
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'aurora-beat-visualizer.webm'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      showToast('Recording saved');
    };
    rec.start();
    recordBtn.textContent = '● Recording…';
    setTimeout(() => { try { rec.stop(); } catch (e) {} recordBtn.textContent = '● Record 10s WebM Clip'; }, 10000);
  });
  copyPropsBtn.addEventListener('click', async () => {
    const props = { fps: 30, durationInFrames: 300, bass: parseInt(bassSlider.value, 10), flow: parseFloat(flowSlider.value) / 100, glow: parseInt(glowSlider.value, 10), density: parseInt(densitySlider.value, 10), geometry: viz.geometry, palette: viz.palette, bpm: viz.bpm };
    const ok = await copyText(JSON.stringify(props, null, 2));
    showToast(ok ? 'Remotion props copied' : 'Copy failed');
  });

  // ---------- Studio 2: Director ----------
  const musicSelect = document.getElementById('directorMusic');
  Object.entries(MUSIC).forEach(([key, m]) => {
    const opt = document.createElement('option'); opt.value = key; opt.textContent = `${m.label} (${m.bpm} BPM)`;
    musicSelect.appendChild(opt);
  });
  const genBtn = document.getElementById('generateDirector');
  const downloadStoryboard = document.getElementById('downloadStoryboard');
  let lastStoryboard = null;
  const directorOutputs = () => {
    const mode = document.getElementById('productionMode').value;
    const persona = document.getElementById('persona').value.trim() || '(unnamed)';
    const bpm = parseInt(document.getElementById('directorBpm').value, 10) || 120;
    const theme = document.getElementById('directorTheme').value;
    const musicKey = document.getElementById('directorMusic').value;
    const music = MUSIC[musicKey]; const brand = BRAND[theme];
    const acts = [document.getElementById('act1').value, document.getElementById('act2').value, document.getElementById('act3').value, document.getElementById('act4').value];
    const flagged = document.getElementById('flagReview').checked;
    const startFrame = `${persona} as a consistent 2D/3D character anchor, ${brand.label} palette (${brand.swatches.join(', ')}), cinematic lighting, hero pose`;
    const endFrame = `${persona} resolution pose echoing the opening, ${brand.label} palette, stable anchor end-frame`;
    const characterSheet = `Start-frame anchor: ${startFrame}\nEnd-frame anchor: ${endFrame}\nCharacter sheet: ${persona} — locked palette ${brand.label}, ${music.bpm} BPM rhythm, ${music.key} key`;
    const camera = `Beat-locked camera: dolly-in on beat 1 of each phrase (${bpm} BPM), lip-sync accents on 2-and-4, 24fps, locked 3rd-rail cutaways, whip-pan on impact beats.`;
    const musicOut = `Suno/Udio: ${music.prompt}\nBPM ${bpm} (locked to ${music.bpm}) · key ${music.key}\nNegative: ${music.negative}\nFFmpeg: ffmpeg -i voice.wav -i music.ogg -filter_complex "volume=0.18[a];[a][b]amix=inputs=2,volume=1.0[out],volume=1.0[ducked];${music.ducking.split(' ')[0]}[ducked]" -ac 2 -ar 48000 out.wav`;
    const storyboard = { title: `${persona} — ${brand.label}`, mode, persona, bpm, theme, music: musicKey, flagged, acts, durationInFrames: 90, fps: 30, remotion: { composition: 'DirectorVideo', size: '1920x1080', anchor: 'start_end_frame' } };
    return { characterSheet, camera, musicOut, storyboard, brand, music };
  };
  const copyRow = (text) => `<div class="copy-row"><button class="btn btn-gold copy-btn" data-copy="${text.replace(/"/g, '&quot;')}">Copy</button></div>`;
  genBtn.addEventListener('click', () => {
    const out = directorOutputs();
    lastStoryboard = out.storyboard;
    document.getElementById('outCharacterSheet').innerHTML = `<h4>1 · Character Sheet / Start- & End-Frame Anchor Prompts</h4><pre>${out.characterSheet}</pre>` + copyRow(out.characterSheet);
    document.getElementById('outCamera').innerHTML = `<h4>2 · Beat-Locked Camera Motion & Lip/Rhythm Prompts</h4><pre>${out.camera}</pre>` + copyRow(out.camera);
    document.getElementById('outMusic').innerHTML = `<h4>3 · Suno/Udio Prompt + FFmpeg Ducking</h4><pre>${out.musicOut}</pre>` + copyRow(out.musicOut);
    document.getElementById('outStoryboard').innerHTML = `<h4>4 · Remotion Storyboard Entry</h4><pre>${JSON.stringify(out.storyboard, null, 2)}</pre><button class="btn btn-ghost" id="downloadStoryboard2" type="button">Download JSON</button>`;
    const dl = document.getElementById('downloadStoryboard2');
    if (dl) dl.addEventListener('click', downloadStoryboardJSON);
    showToast('Outputs generated — ' + (out.storyboard.flagged ? 'flagged for human review' : 'ready'));
  });
  const downloadStoryboardJSON = () => {
    if (!lastStoryboard) { showToast('Generate first'); return; }
    const blob = new Blob([JSON.stringify(lastStoryboard, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'storyboard-entry.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  };
  downloadStoryboard.addEventListener('click', downloadStoryboardJSON);

  // ---------- Init ----------
  renderCatalogue();
  const first = VIDEOS[0];
  if (first) { state.selectedId = first.id; loadStage(first); }
})();
