// 金粉、花瓣，以及紅包／金幣雨
window.Dust = (() => {
  const canvas = document.getElementById('dust');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const sprites = {};
  for (const n of ['envelope', 'coin', 'ingot']) {
    // 先畫好帶金色光暈的圖，紅包在紅底上才看得清楚
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas');
      c.width = im.naturalWidth + 40;
      c.height = im.naturalHeight + 40;
      const g = c.getContext('2d');
      g.shadowColor = '#ffd873';
      g.shadowBlur = 16;
      g.drawImage(im, 20, 20);
      g.drawImage(im, 20, 20);
      sprites[n] = c;
    };
    im.src = `img/${n}.webp`;
  }
  const RAIN = { envelope: ['envelope', 'envelope', 'coin'], coin: ['coin', 'coin', 'ingot'] };

  const dust = Array.from({ length: 70 }, (_, i) => ({
    petal: i % 7 === 0, x: rnd(0, W), y: rnd(0, H), r: rnd(1.5, 4.5), v: rnd(18, 55), p: rnd(0, 6.3), s: rnd(.4, 1.4)
  }));
  let rain = [];

  function drawDust(d, t) {
    const x = d.x + Math.sin(t * d.s + d.p) * 40;
    ctx.save();
    ctx.translate(x, d.y);
    ctx.rotate(t * d.s + d.p);
    if (d.petal) {
      ctx.globalAlpha = .75;
      ctx.fillStyle = '#ff7d74';
      ctx.scale(1, .55 + .35 * Math.sin(t * d.s * 2 + d.p));
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.quadraticCurveTo(13, 0, 0, 11);
      ctx.quadraticCurveTo(-13, 0, 0, -11);
      ctx.fill();
    } else {
      ctx.globalAlpha = .35 + .6 * Math.abs(Math.sin(t * d.s * 1.6 + d.p));
      ctx.fillStyle = '#ffd873';
      ctx.fillRect(-d.r, -d.r * .6, d.r * 2, d.r * 1.2);
    }
    ctx.restore();
  }

  let last = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(now - last, 100) / 1000, t = now / 1000;
    last = now;
    ctx.clearRect(0, 0, W, H);
    for (const d of dust) {
      d.y += d.v * dt;
      if (d.y > H + 20) { d.y = -20; d.x = rnd(0, W); }
      drawDust(d, t);
    }
    for (const c of rain) {
      c.y += c.v * dt;
      if (c.y > H + 150 && c.rounds-- > 0) { c.y = -150; c.x = rnd(0, W); }
      const im = sprites[c.name];
      if (!im || c.y > H + 150) continue;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(Math.sin(t * c.s + c.p) * .7);
      ctx.drawImage(im, -c.size / 2, -c.size / 2, c.size, c.size * im.height / im.width);
      ctx.restore();
    }
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(tick);

  return {
    set(page) {
      canvas.hidden = page.type === 'video';
      const names = RAIN[page.rain] || [];
      rain = names.length ? Array.from({ length: 34 }, (_, i) => ({
        name: names[i % names.length], x: rnd(0, W), y: rnd(-H, 0), v: rnd(170, 380), s: rnd(.8, 2), p: rnd(0, 6.3), size: rnd(55, 110), rounds: 1   // 落兩輪就停，不一直擋住標題
      })) : [];
    }
  };
})();
