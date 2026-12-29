// 各種頁面的版型。每個函式把畫面放進 el，需要收尾時回傳清除函式。
window.PAGES = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const img = (name, cls = name) => `<img class="${cls}" src="img/${name}.webp" alt="">`;
  const photo = p => typeof p === 'number' ? sheepSVG(p) : `<img src="${esc(p)}" alt="">`;
  // 完整顯示整張照片，不裁切；照片和外框比例不同時，空隙用同一張照片的模糊放大版補滿
  const whole = p => typeof p === 'number' ? sheepSVG(p)
    : `<img class="fill" src="${esc(p)}" alt=""><img class="whole" src="${esc(p)}" alt="">`;
  const logo = (tone, where) => `<img class="logo ${where}" src="img/logo-${tone}.webp" alt="廣藝基金會">`;
  const chars = (s, start = 0) => [...s].map((c, i) => `<span style="--i:${start + i}">${esc(c)}</span>`).join('');

  const lanterns = `<div class="lanterns l">${img('lantern-big', 'big')}${img('lantern-small', 'small')}</div>
    <div class="lanterns r">${img('lantern-big', 'big')}${img('lantern-small', 'small')}</div>`;
  const corners = `<div class="corner l">${img('waves')}${img('fan')}</div><div class="corner r">${img('waves')}${img('fan')}</div>`;
  const drape = `<div class="drape">${img('drape', 'l')}${img('drape', 'r')}</div>`;
  const stage = body => `<div class="bg stage-bg"></div>${corners}${body}`;
  const frame = body => `<div class="bg frame-bg"></div>${img('pine')}${img('bird')}${img('cloud')}${img('chun')}${body}`;

  const seal = p => p.no
    ? `<div class="seal">${img('circle')}<b>${esc(p.no)}</b></div>`
    : `<div class="seal art">${img(p.art)}</div>`;

  // 祝福語先放空的 q，再由 fillWishes 填入本人最新的留言
  const wish = p => [p.from || p.name].flat().map((from, i, all) =>
    `<q data-from="${esc(from)}" data-wish="${i ? '' : esc(p.wish || '')}"${all.length > 1 ? ' class="multi"' : ''}></q>`).join('');
  // 短句優先在標點後面換行，長留言照一般方式換行
  const phrases = t => t.length > 24 ? esc(t)
    : t.match(/[^，。！？、；]*[，。！？、；]*/g).filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('');
  function fillWishes(root) {
    for (const q of root.querySelectorAll('q[data-from]')) {
      const said = MessageStore.latest(q.dataset.from);
      const text = said || q.dataset.wish;
      if (q.dataset.shown === text) continue;
      q.dataset.shown = text;
      // 合照有多人時，標出是誰的留言
      const who = said && q.classList.contains('multi') ? `<small>${esc(q.dataset.from.split(' ')[0])}</small>` : '';
      q.innerHTML = text ? `<div>${who}${phrases(text)}</div>` : '';
      // 留言最長 80 字，超過 CSS 設定的 max-height 時縮小字級
      q.style.fontSize = '';
      if (!text) continue;
      const css = getComputedStyle(q);
      const max = parseFloat(css.maxHeight);
      for (let size = parseFloat(css.fontSize); size > 20 && q.firstChild.offsetHeight > max; ) q.style.fontSize = `${size -= 2}px`;
    }
  }
  addEventListener('messages', () => fillWishes(document));
  // 姓名固定一行，--n 是大約幾個中文字寬，太長時 CSS 會自動縮小字級
  const named = s => `<b style="--n:${[...String(s)].reduce((n, c) => n + (c.charCodeAt(0) < 256 ? .6 : 1), 0).toFixed(1)}">${esc(s)}</b>`;
  // 年資同仁：照片完整顯示，姓名和祝福語放在一起。整頁是同一個人（who）時，照片只放照片
  const colleague = (p, i, only) => `<figure style="--i:${i}"><div class="photo">${whole(p.photo)}</div>${
    p.tag ? `<i>${esc(p.tag)}</i>` : ''}${!only && (p.name || p.from) ? `<figcaption>${named(p.name)}${wish(p)}</figcaption>` : ''}</figure>`;
  const cropped = ({ photo: src, crop: [x, y, w] }) =>
    `<img class="cropped" src="${esc(src)}" alt="" style="width:${100 / w}%;transform:translate(${-x * 100}%,${-y * 100}%)">`;
  const portrait = (p, i) => `<figure style="--i:${i}"><div class="photo">${p.crop ? cropped(p) : photo(p.photo)}</div>${
    p.tag ? `<i>${esc(p.tag)}</i>` : ''}${p.name ? `<figcaption>${named(p.name)}</figcaption>` : ''}</figure>`;

  // 輪流把 on 標在第 0..n-1 個項目上
  function cycle(n, seconds, show) {
    let i = 0;
    show(0);
    const t = setInterval(() => show(i = (i + 1) % n), seconds * 1000);
    return () => clearInterval(t);
  }

  return {
    wall(el) {
      el.innerHTML = '<div class="bg wall-bg"></div><div class="wall"></div>';
      return Wall.mount(el.lastElementChild);
    },

    cover(el, p) {
      el.innerHTML = stage(`${img('circle', 'cover-circle')}${lanterns}${logo('dark', 'inside')}
        <h1 class="gold cover-title">${p.lines.map((l, i) => `<div>${chars(l, i * 4)}</div>`).join('')}</h1>
        <div class="info">${p.info.map(t => `<p>${esc(t)}</p>`).join('')}</div>${img('sun', 'sun a')}${img('sun', 'sun b')}`);
    },

    agenda(el, p) {
      el.innerHTML = stage(`${lanterns}${logo('dark', 'top')}<h1 class="gold agenda-title">${esc(p.title)}</h1>
        <ol class="agenda">${p.items.map((t, i) => `<li style="--i:${i}"><div class="medal">${img('circle')}<b>${esc(t.no)}</b></div>
          <div class="v"><strong>${esc(t.big)}</strong><span>${esc(t.small)}</span></div></li>`).join('')}</ol>`);
      const items = el.querySelectorAll('li');
      return cycle(items.length, 2.4, i => items.forEach((e, k) => e.classList.toggle('on', k === i)));
    },

    chapter(el, p) {
      const longest = Math.max(...p.lines.map(l => l.length));
      let n = 0;
      el.innerHTML = stage(`${drape}${lanterns}${logo('dark', 'top')}${img('sun', 'sun c')}
        <div class="chapter">${seal(p)}<h1 class="gold" style="--n:${longest}">${
          p.lines.map(l => { const h = `<div>${chars(l, n)}</div>`; n += l.length; return h; }).join('')}</h1></div>`);
    },

    show(el, p) {
      el.innerHTML = frame(`${logo('light', 'bottom')}<div class="show ${p.art || 'fu'}">${img(p.art || 'fu', 'art')}
        <div><h1 class="gold" style="--n:${Math.max(4, p.title.length)}">${chars(p.title)}</h1>${p.sub ? `<h2 class="gold">${esc(p.sub)}</h2>` : ''}</div></div>`);
    },

    people(el, p) {
      el.innerHTML = frame(`<h1 class="gold head">${esc(p.title)}</h1>
        <div class="people n${p.people.length}${p.who ? ' same' : ''}">${p.people.map((x, i) => colleague(x, i, p.who)).join('')}</div>
        ${p.who ? `<div class="caption">${esc(p.who.name)}${wish(p.who)}</div>` : ''}`);
      fillWishes(el);
    },

    staffwall(el, p) {
      el.innerHTML = frame(`<h1 class="gold head">${esc(p.title)}</h1><div class="staffwall">${p.people.map(portrait).join('')}</div>`);
    },

    guests(el, p) {
      el.innerHTML = frame(`${logo('light', 'bottom')}<div class="guests n${p.guests.length}">${p.guests.map((g, i) => `
        <article style="--i:${i}"><div class="photo">${(g.photos && p.guests.length === 1 ? g.photos : [g.photo])
          .map(x => `<div class="shot">${whole(x)}</div>`).join('')}</div>
        <div class="who"><span>${esc(g.org)}</span><h2>${esc(g.name)}</h2>${wish(g)}</div></article>`).join('')}</div>`);
      fillWishes(el);
      const shots = el.querySelectorAll('.n1 .shot');
      if (shots.length > 1) return cycle(shots.length, 5, i => shots.forEach((e, k) => e.classList.toggle('on', k === i)));
      el.querySelectorAll('.shot').forEach(e => e.classList.add('on'));
    },

    guestgrid(el, p) {
      el.innerHTML = frame(`<h1 class="gold head">${esc(p.title)}</h1><div class="guestgrid">
        <div class="cells">${p.guests.map((g, i) => `<div class="cell" style="--i:${i}">${whole(g.photo)}</div>`).join('')}</div>
        <div class="focus"></div></div>`);
      const cells = el.querySelectorAll('.cell');
      const focus = el.querySelector('.focus');
      return cycle(p.guests.length, p.seconds, i => {
        const g = p.guests[i];
        cells.forEach((e, k) => e.classList.toggle('on', k === i));
        focus.innerHTML = `<div class="photo">${whole(g.photo)}</div><div class="who"><span>${esc(g.org)}</span><h2>${esc(g.name)}</h2>${wish(g)}</div>`;
        fillWishes(focus);
      });
    },

    marquee(el, p) {
      // 同一組照片接兩次，捲完第一組時剛好和起點一樣，看不出接縫
      const set = p.photos.map(x => `<div class="photo">${photo(x)}</div>`).join('');
      el.innerHTML = stage(`${lanterns}<h1 class="gold head">${esc(p.title)}</h1>
        <div class="marquee"><div style="animation-duration:${Number(p.seconds)}s">${set}${set}</div></div>`);
    },

    video(el, p) {
      if (!p.src) {
        el.innerHTML = `<div class="video"><h1 class="gold">${esc(p.title)}</h1><p>影片播放位置，提供影片後放入</p></div>`;
        return;
      }
      el.innerHTML = `<div class="video"><video src="${esc(p.src)}" playsinline></video></div>`;
      const v = el.querySelector('video');
      v.play().catch(() => { v.controls = true; });
      return () => v.pause();
    },

    ending(el, p) {
      el.innerHTML = `<div class="bg ending-bg"></div><div class="ending"><div class="words">${
        p.words.map((w, i) => `<b style="--i:${i}">${esc(w)}</b>`).join('')}</div>
        ${p.lines.map(l => `<p>${esc(l)}</p>`).join('')}<img src="img/logo-dark.webp" alt="廣藝基金會"></div>`;
    }
  };
})();
