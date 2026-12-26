window.W ||= {};
// chapter one: seven machines in a ring, each with its cofactor in place
W.book = (kit, id) => {
  const N = ['iron', 'B1', 'B2', 'B3', 'B5', 'lipoic acid', 'magnesium'], R = kit.rng(8), cx = 510, cy = 1075, rr = 232, pos = N.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; });
  const L = (...a) => W.stroke(W.wob(R, ...a), 4), x0 = 90, x1 = 930, y0 = 640, y1 = 1470; let s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" style="fill:var(--card)"/>' + L(x0, y0, x1, y0) + L(x1, y0, x1, y1) + L(x1, y1, x0, y1) + L(x0, y1, x0, y0);
  for (let k = 1; k < 5; k++) s += W.stroke(W.wob(R, x1 + k * 5, y0 + 8 + k * 4, x1 + k * 5, y1 + k * 5), 1.8) + W.stroke(W.wob(R, x0 + 8 + k * 4, y1 + k * 5, x1 + k * 5, y1 + k * 5), 1.8); s += W.stroke(W.wob(R, 140, 742, 880, 742), 2);
  pos.forEach(([x, y], i) => { s += '<g class="' + id + '-w">' + W.gear(kit, id + '-g' + i, 112, 12, i + 2) + '</g>'; }); pos.forEach((_, i) => { s += W.token(id + '-t', 39); });
  const html = '<div class="tag" style="left:140px;top:676px;font-size:46px;font-style:normal"><b style="font-weight:600">Chapter 1.</b> The body as it works</div>' + pos.map(([x, y], i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; return '<div class="tag ' + id + '-l chip" style="left:' + (x + 0 - 110) + 'px;top:' + (y + 46) + 'px;width:220px;text-align:center;font-size:36px;background:none;padding:0"><span style="background:var(--card);padding:0 10px 5px;border-radius:4px">' + N[i] + '</span></div>'; }).join('');
  return { svg: s, html, pos, bind(root) { this.w = [...root.querySelectorAll('.' + id + '-w')]; this.t = [...root.querySelectorAll('.' + id + '-t')]; this.l = [...root.querySelectorAll('.' + id + '-l')]; return this; },
    // turn: degrees; out[i]: 0 in place, 1 gone
    set(turn, out = []) { this.w.forEach((e, i) => { const a = i % 2 ? -1 : 1; W.at(e, ...pos[i], a * (typeof turn === 'function' ? turn(i) : turn) + i * 7); }); this.t.forEach((e, i) => { const o = out[i] || 0; W.at(e, pos[i][0], pos[i][1] + 260 * o * o, (i % 2 ? -1 : 1) * (typeof turn === 'function' ? turn(i) : turn) + i * 7 + 90 * o); e.style.opacity = 1 - o; this.l[i].style.opacity = 1 - .75 * o; }); } };
};
