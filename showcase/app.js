(() => {
  const root = document.documentElement;

  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const stored = localStorage.getItem('showcase-theme');
  if (stored === 'day' || stored === 'night') {
    root.setAttribute('data-theme', stored);
  }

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

  const toast = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  };

  const copyButtons = document.querySelectorAll('.copy-btn[data-copy]');
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      const ok = await copyText(text);
      if (ok) {
        const original = btn.textContent;
        btn.textContent = 'Copied';
        btn.classList.add('is-copied');
        showToast('Copied: ' + text);
        setTimeout(() => { btn.textContent = original; btn.classList.remove('is-copied'); }, 1800);
      } else {
        showToast('Copy failed — select the command manually');
      }
    });
  });

  const chapterButtons = document.querySelectorAll('.chapter-btn');
  chapterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const video = document.getElementById(btn.getAttribute('data-video'));
      const time = parseFloat(btn.getAttribute('data-time'));
      if (!video || Number.isNaN(time)) return;
      const activate = () => {
        video.currentTime = time;
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      };
      if (video.readyState >= 1) activate();
      else video.addEventListener('loadedmetadata', activate, { once: true });
      chapterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  const sections = document.querySelectorAll('.catalogue-section');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const scrollSpyTargets = ['project-tutor', 'project-freerouter', 'benchmarks'];

  const applyFilter = (filter) => {
    filterTabs.forEach((t) => t.classList.toggle('is-active', t.getAttribute('data-filter') === filter));
    const show = (el, on) => {
      if (filter === 'all') { el.classList.remove('is-hidden'); el.classList.remove('is-dimmed'); return; }
      if (filter === 'benchmarks') {
        const hasBench = el.id === 'project-freerouter';
        el.classList.toggle('is-hidden', !hasBench);
        el.classList.remove('is-dimmed');
        return;
      }
      if (filter === 'resources') {
        el.classList.toggle('is-hidden', el.id !== 'project-tutor' && el.id !== 'project-freerouter');
        return;
      }
      const matches = el.getAttribute('data-category') === filter;
      el.classList.toggle('is-hidden', !matches);
    };
    sections.forEach((s) => show(s));
    document.querySelectorAll('[data-category]').forEach((el) => {
      if (filter === 'all') { el.classList.remove('is-dimmed'); return; }
      const matches = el.getAttribute('data-category') === filter ||
        (filter === 'benchmarks' && el.id === 'benchmarks') ||
        (filter === 'resources' && el.getAttribute('data-category') === 'resources');
      el.classList.toggle('is-dimmed', !matches);
    });
    if (filter === 'benchmarks') {
      const bm = document.getElementById('benchmarks');
      if (bm) bm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (filter === 'resources') {
      const fr = document.getElementById('project-freerouter');
      if (fr) fr.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (filter !== 'all') {
      const target = document.getElementById(filter === 'tutor' ? 'project-tutor' : 'project-freerouter');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => applyFilter(tab.getAttribute('data-filter')));
  });

  const setActiveFromScroll = () => {
    const y = window.scrollY + 160;
    for (const id of scrollSpyTargets) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= y) {
        const key = id === 'project-tutor' ? 'tutor' : id === 'project-freerouter' ? 'freerouter' : 'benchmarks';
        filterTabs.forEach((t) => t.classList.toggle('is-active', t.getAttribute('data-filter') === key));
        return;
      }
    }
  };
  window.addEventListener('scroll', setActiveFromScroll, { passive: true });
})();
