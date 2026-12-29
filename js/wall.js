// 留言版：兩欄向上循環捲動，新留言先放大亮相再加入捲動
window.Wall = (() => {
  const cfg = window.SITE_CONFIG;
  const GAP = 24;
  const messages = [];          // 目前所有留言，舊到新
  const queue = [];             // 等待亮相的新留言
  let columns = [];             // [{ el, offset }]
  let root = null, spot = null, timer = 0, frame = 0, last = 0;

  function card(m) {
    const el = document.createElement('article');
    el.className = 'msg';
    el.dataset.id = m.id;
    const text = document.createElement('p');
    text.textContent = m.text;
    const name = document.createElement('b');
    name.textContent = m.name;
    el.append(text, name);
    return el;
  }

  const colHeight = c => [...c.el.children].reduce((h, e) => h + e.offsetHeight + GAP, 0);

  function insert(m, fresh) {
    const c = columns.reduce((a, b) => colHeight(b) < colHeight(a) ? b : a);
    const el = card(m);
    if (fresh) el.classList.add('fresh');
    // 接在畫面下緣第一張看不到的卡片前面，讓新留言馬上捲進來
    const view = c.el.parentElement.clientHeight;
    let y = -c.offset, before = null;
    for (const e of c.el.children) {
      if (y >= view) { before = e; break; }
      y += e.offsetHeight + GAP;
    }
    c.el.insertBefore(el, before);
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(now - last, 100) / 1000;
    last = now;
    for (const c of columns) {
      const first = c.el.firstElementChild;
      if (!first) continue;
      const step = first.offsetHeight + GAP;
      const scrolls = colHeight(c) - step >= c.el.parentElement.clientHeight;
      if (scrolls) c.offset += cfg.scrollSpeed * dt;
      else c.offset = Math.max(0, c.offset - cfg.scrollSpeed * dt);
      if (scrolls && c.offset >= step) {
        c.offset -= step;
        first.classList.remove('fresh');
        c.el.append(first);
      }
      c.el.style.transform = `translate3d(0,${-c.offset}px,0)`;
    }
  }

  function nextSpotlight() {
    if (!root || timer || !queue.length) return;
    const m = queue.shift();
    const big = card(m);
    big.classList.add('big');
    spot.replaceChildren(big);
    // 長留言縮小字級，放大亮相時才不會蓋到背景上的標題
    const text = big.firstElementChild;
    for (let size = 72; size > 36 && big.offsetHeight > spot.clientHeight - 60; ) text.style.fontSize = `${size -= 2}px`;
    spot.classList.add('on');
    // 同時湧入很多留言時縮短亮相時間，避免越排越久
    const seconds = queue.length > 4 ? 1.4 : cfg.spotlightSeconds;
    timer = setTimeout(() => {
      spot.classList.remove('on');
      insert(m, true);
      timer = setTimeout(() => { timer = 0; nextSpotlight(); }, 500);
    }, seconds * 1000);
  }

  function remove(id) {
    for (const list of [messages, queue]) {
      const i = list.findIndex(m => m.id === id);
      if (i >= 0) list.splice(i, 1);
    }
    if (!root) return;
    for (const e of root.querySelectorAll('.msg')) if (e.dataset.id === id) e.remove();
  }

  function onChange({ added, removed, initial }) {
    removed.forEach(remove);
    for (const m of added) {
      messages.push(m);
      if (!root) continue;
      if (initial) insert(m); else queue.push(m);
    }
    while (messages.length > cfg.maxMessages) remove(messages[0].id);
    nextSpotlight();
  }

  function qr() {
    const box = document.createElement('aside');
    box.className = 'qr';
    const demo = window.MessageStore.isDemo;
    const code = qrcode(0, 'M');
    code.addData(demo ? 'https://example.com/' : cfg.messageUrl || new URL('message.html', location.href).href);
    code.make();
    box.innerHTML = `<h2>掃描留言</h2><div class="code${demo ? ' demo' : ''}">${code.createSvgTag({ scalable: true, margin: 0 })}</div>
      <p>${demo ? '示意圖，之後換成正式連結' : '寫下祝福，馬上登上大螢幕'}</p>`;
    return box;
  }

  function mount(el) {
    el.innerHTML = '<div class="cols"><div class="col"><div></div></div><div class="col"><div></div></div></div><div class="spot"></div>';
    el.append(qr());
    root = el;
    spot = el.querySelector('.spot');
    columns = [...el.querySelectorAll('.col > div')].map(e => ({ el: e, offset: 0 }));
    messages.forEach(m => insert(m));
    last = performance.now();
    frame = requestAnimationFrame(tick);
    return unmount;
  }

  function unmount() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    timer = 0;
    queue.length = 0;
    root = null;
  }

  window.MessageStore.listen(onChange);
  return { mount };
})();
