window.W ||= {};
// the line-up, standing still, with a marker ring round one column
W.hist = (kit, id, words, o = {}) => {
  const c = W.crowd(kit, id), a = W.axis(kit, id), R = kit.rng(o.seed || 4), k = o.col, x = W.COL(k), top = o.top || 1180; let d = 'M'; for (let i = 0; i <= 40; i++) { const q = -2 + i * (2 * Math.PI + .35) / 40; d += (x + (50 + i * .14) * Math.cos(q) + R() * 2).toFixed(1) + ' ' + ((top + 1405) / 2 + ((1405 - top) / 2 + i * .2) * Math.sin(q) + R() * 2).toFixed(1) + (i < 40 ? 'L' : ''); }
  const D = W.draw(kit, id, '', a.svg + c.svg + '<path class="' + id + '-ring" pathLength="1" d="' + d + '" fill="none" stroke-width="15" stroke-linecap="round" opacity=".6" style="stroke:var(--second)"/>' + (o.svg || ''), a.html + (o.html || '')); c.bind(D.root); const say = W.say(kit, words), ring = D.q(id + '-ring')[0], dim = o.dim ?? .32;
  return { D, c, render(t, t0 = .8) { say(t); const p = kit.eio(kit.seg(t, t0, t0 + .9)); W.ink(ring, p); ring.style.opacity = p ? .6 : 0; for (let i = 0; i < 100; i++) c.set(i, ...W.slot[i], 49, (7 - W.count[i]) / 7, W.count[i] === k ? 1 : 1 - (1 - dim) * p); } };
};
