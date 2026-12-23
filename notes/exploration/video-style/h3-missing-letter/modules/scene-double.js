const { seg, eo, ei } = kit, N = [4, 5, 6, 3, 5, 0, 6, 4];
kit.scene('double', {
  init(kit) { this.P = []; let s = ''; for (let r = 0; r < 6; r++) N.forEach((n, i) => { if (r < n) { this.P.push([i, r]); s += W.tile(kit, 'db-t', W.WORD[i], 88); } });
    this.D = W.draw(kit, 'double', '', s + W.slots(kit, 730, 'db-h') + [...W.WORD].map((l, i) => i === 5 ? '' : '<g transform="translate(' + W.WX(i) + ' 730)">' + W.tile(kit, 'db-w', l) + '</g>').join('') + W.floor(kit, 1446)); this.t = this.D.q('db-t'); this.h = this.D.q('db-h')[0]; this.s = W.say(kit, [['You have the others in double, in triple.', .1, 3.4], ['The word stays unfinished.', 3.6]]); },
  render(t) { this.s(t); this.h.style.opacity = .65 + .35 * Math.sin((t + 6) * 5); this.t.forEach((e, k) => { const [i, r] = this.P[k], a = .3 + k * .095, p = seg(t, a, a + .45), y = 1446 - 46 - r * 92, b = Math.sin(Math.PI * seg(t, a + .45, a + .65)) * 9; W.at(e, W.WX(i) + ((k * 7) % 5 - 2), 730 + (y - 730) * ei(p) - b, ((k * 13) % 7 - 3) * .8); e.style.opacity = p > 0 ? 1 : 0; }); }
});
