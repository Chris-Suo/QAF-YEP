// 示意照片：依編號畫出不同造型的小羊
window.sheepSVG = function (n) {
  const pick = (list, k) => list[Math.floor(n / k) % list.length];
  const [bg1, bg2] = pick([['#ffe3b0', '#f7b55c'], ['#ffd0c2', '#ef7f68'], ['#cfe8dc', '#6fb096'], ['#d6e2f5', '#7d9ccb'],
    ['#f9d5e2', '#d9789c'], ['#efe0c8', '#c39a66'], ['#dcd3ee', '#9480c0']], 1);
  const wool = pick(['#fffaf0', '#fff', '#fdeedb', '#f3ece6'], 3);
  const coat = pick(['#c8161d', '#8f1220', '#1f5c4d', '#273a6b', '#b4541a'], 2);
  const ink = '#4a2a22';
  const curls = [[150, 128, 50], [205, 108, 54], [255, 128, 50], [118, 172, 42], [284, 172, 42], [122, 222, 36], [280, 222, 36]]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const extra = [
    '',
    `<g fill="none" stroke="${ink}" stroke-width="5"><circle cx="172" cy="206" r="22"/><circle cx="230" cy="206" r="22"/><path d="M194 206h14"/></g>`,
    '<g fill="#f2b632" stroke="#a86a12" stroke-width="3"><path d="M200 308l-36-20v40zM200 308l36-20v40z"/><circle cx="200" cy="308" r="9"/></g>',
    '<g fill="#e4506a"><circle cx="276" cy="112" r="11"/><circle cx="296" cy="112" r="11"/><circle cx="270" cy="130" r="11"/><circle cx="302" cy="130" r="11"/><circle cx="286" cy="142" r="11"/><circle cx="286" cy="126" r="9" fill="#ffd66b"/></g>'
  ][n % 4];
  const hat = n % 3 ? '' : `<path d="M148 104q52-66 104 0z" fill="${coat}" stroke="#e8b64c" stroke-width="6"/><circle cx="200" cy="66" r="10" fill="#e8b64c"/>`;
  return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMax meet" role="img" aria-label="示意照片">
    <defs><radialGradient id="sg${n}" cy=".4"><stop stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></radialGradient></defs>
    <rect x="-400" y="-400" width="1200" height="1200" fill="url(#sg${n})"/>
    <path d="M72 420q8-132 128-132t128 132z" fill="${coat}"/><path d="M168 290l32 44 32-44z" fill="${wool}"/>
    <path d="M200 334v86" stroke="#e8b64c" stroke-width="5"/>
    <g fill="${wool}">${curls}</g>
    <g fill="#f3c2ac"><ellipse cx="92" cy="198" rx="38" ry="19" transform="rotate(-24 92 198)"/><ellipse cx="310" cy="198" rx="38" ry="19" transform="rotate(24 310 198)"/></g>
    <ellipse cx="201" cy="216" rx="72" ry="66" fill="#fbdcc8"/>
    <g fill="${wool}"><circle cx="168" cy="152" r="28"/><circle cx="204" cy="144" r="30"/><circle cx="238" cy="154" r="26"/></g>
    <g fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"><path d="M160 208q12-13 24 0M218 208q12-13 24 0M184 240q9 12 17 0q9 12 17 0"/></g>
    <g fill="#f59d8c" opacity=".7"><circle cx="150" cy="232" r="12"/><circle cx="252" cy="232" r="12"/></g>
    ${hat}${extra}</svg>`;
};
