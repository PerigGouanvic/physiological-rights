window.W ||= {};
// a hand-drawn line: straight, with a slight tremor
W.wob = (R, x0, y0, x1, y1, a = 1.6) => {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.max(2, Math.floor(L / 38)), nx = -(y1 - y0) / L, ny = (x1 - x0) / L, P = [];
  for (let i = 0; i <= n; i++) { const k = i > 0 && i < n ? (R() * 2 - 1) * a : 0; P.push([x0 + (x1 - x0) * i / n + nx * k, y0 + (y1 - y0) * i / n + ny * k]); }
  let d = 'M' + P[0].map(v => v.toFixed(1)).join(' ');
  for (let i = 1; i < P.length; i++) { const m = [(P[i - 1][0] + P[i][0]) / 2, (P[i - 1][1] + P[i][1]) / 2]; d += ' Q' + P[i - 1].map(v => v.toFixed(1)).join(' ') + ' ' + m.map(v => v.toFixed(1)).join(' '); }
  return d + ' L' + P[n].map(v => v.toFixed(1)).join(' ');
};
W.stroke = (d, w, c = 'main', more = '') => '<path d="' + d + '" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="' + w + '" style="stroke:var(--' + c + ')" ' + more + '/>';
// oblique hatching inside a clip
W.hatch = (R, x, y, w, h, gap, sw, clip, more = '') => {
  let s = ''; for (let k = -h; k < w; k += gap) s += W.stroke(W.wob(R, x + k, y, x + k + h, y + h, 1.1), (sw * (.75 + R() * .45)).toFixed(2), 'main', more);
  return '<g clip-path="url(#' + clip + ')">' + s + '</g>';
};
// broken wavy engraving line, from x0 to x1
W.ripple = (R, x0, x1, y, am, gap) => {
  let d = '', x = x0; while (x < x1) { const e = Math.min(x1, x + 110 + R() * 190), n = Math.max(2, Math.floor((e - x) / 26)); d += 'M' + x.toFixed(0) + ' ' + y.toFixed(1);
    for (let k = 1; k <= n; k++) { const xx = x + (e - x) * k / n; d += ' Q' + (xx - (e - x) / n / 2).toFixed(1) + ' ' + (y + am * (k % 2 ? 1 : -1)).toFixed(1) + ' ' + xx.toFixed(1) + ' ' + y.toFixed(1); }
    x = e + (6 + R() * 20) * gap; } return d; };
// the paper every scene is drawn on
W.paper = (kit, id) => { const R = kit.rng(4); let f = ''; const r = (a, b) => (a + R() * (b - a)).toFixed(0);
  for (let i = 0; i < 230; i++) f += '<path d="M' + r(0, 1080) + ' ' + r(0, 1920) + 'q' + r(-20, 20) + ' ' + r(-20, 20) + ' ' + r(-36, 36) + ' ' + r(-36, 36) + '" fill="none" stroke-width="1" style="stroke:var(--fibre)" opacity="' + (.06 + R() * .14).toFixed(2) + '"/>';
  return '<div class="ground"><svg class="paper" viewBox="0 0 1080 1920"><defs><radialGradient id="' + id + '-v" cx=".5" cy=".45" r=".8"><stop offset=".6" style="stop-color:var(--edge)" stop-opacity="0"/><stop offset="1" style="stop-color:var(--edge)" stop-opacity=".7"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#' + id + '-v)"/>' + f + '</svg></div>'; };
// draws a stroke by p, 0 to 1 (the path has pathLength="1")
W.ink = (el, p) => { el.style.opacity = p <= 0 ? 0 : 1; el.style.strokeDasharray = p >= 1 ? 'none' : p.toFixed(4) + ' 2'; };
W.show = (el, p, dy = 18) => { el.style.opacity = p; el.style.transform = 'translateY(' + ((1 - p) * dy).toFixed(2) + 'px)'; };
