// 切換：左右鍵換 tab（布幕開合），上下鍵換頁（淡入），F 全螢幕
(() => {
  const TABS = window.TABS;
  const stage = document.getElementById('stage');
  const page = document.getElementById('page');
  const curtain = document.getElementById('curtain');
  const nav = document.getElementById('nav');
  const at = TABS.map(() => 0);      // 每個 tab 停在第幾頁
  let tab = 0, cleanup = null, closing = 0, hideNav = 0;

  function fit() {
    const k = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(${(innerWidth - 1920 * k) / 2}px,${(innerHeight - 1080 * k) / 2}px) scale(${k})`;
  }

  function render() {
    if (cleanup) cleanup();
    const p = TABS[tab].pages[at[tab]];
    const el = document.createElement('section');
    el.className = `page ${p.type}-page`;
    page.append(el);
    cleanup = PAGES[p.type](el, p) || null;
    Dust.set(p);
    for (const old of [...page.children].slice(0, -1)) {
      old.classList.add('leaving');
      setTimeout(() => old.remove(), 600);
    }
    // 記在網址上，當天不小心重新整理也能回到同一頁
    try { history.replaceState(null, '', `#p${tab + 1}-${at[tab] + 1}`); } catch { /* 沙箱內不支援 */ }
    drawNav();
  }

  function goTab(i) {
    if (i < 0 || i >= TABS.length || i === tab) return;
    tab = i;
    drawNav();
    if (closing) return;             // 布幕還在關，打開時直接到最後選的 tab
    curtain.classList.add('closed');
    closing = setTimeout(() => {
      closing = 0;
      render();
      curtain.classList.remove('closed');
    }, 750);
  }

  function goPage(d) {
    const next = at[tab] + d;
    if (closing || next < 0 || next >= TABS[tab].pages.length) return;
    at[tab] = next;
    render();
  }

  function fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  }

  function drawNav() {
    nav.innerHTML = TABS.map((t, i) => `<button data-i="${i}"${i === tab ? ' class="on" aria-current="page"' : ''}>${t.name}${
      i === tab && t.pages.length > 1 ? `<small>${at[i] + 1}/${t.pages.length}</small>` : ''}</button>`).join('');
  }

  const KEYS = {
    ArrowLeft: () => goTab(tab - 1), ArrowRight: () => goTab(tab + 1),
    ArrowUp: () => goPage(-1), ArrowDown: () => goPage(1),
    PageUp: () => goPage(-1), PageDown: () => goPage(1),   // 簡報筆送出的按鍵
    f: fullscreen, F: fullscreen,
    ' ': () => { const v = page.querySelector('.page:last-child video'); if (v) v.paused ? v.play() : v.pause(); }
  };
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || !KEYS[e.key]) return;
    e.preventDefault();
    if (!e.repeat) KEYS[e.key]();
  });
  nav.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) { b.blur(); goTab(+b.dataset.i); }
  });
  addEventListener('mousemove', () => {
    document.body.classList.add('mouse');
    clearTimeout(hideNav);
    hideNav = setTimeout(() => document.body.classList.remove('mouse'), 2500);
  });
  addEventListener('resize', fit);

  const m = location.hash.match(/^#p(\d+)-(\d+)$/);
  if (m && TABS[m[1] - 1]?.pages[m[2] - 1]) { tab = m[1] - 1; at[tab] = m[2] - 1; }
  fit();
  render();
})();
