const { seg, eo, eio } = kit, B = 1360, H = 760, K = 16, y = v => B - v * K, X = [410, 690], V = [17.1, 35.6];
kit.scene('line', {
  init(kit) {
    const R = kit.rng(6); this.T = X.map((_, i) => W.tube(kit, 'li' + i, 170, H)); let r = W.stroke(W.wob(R, 190, y(45), 190, B), 4); for (let v = 0; v <= 45; v += 5) r += W.stroke(W.wob(R, 190, y(v), 190 + (v % 10 ? 16 : 34), y(v), .6), v % 10 ? 2.4 : 4);
    this.D = W.draw(kit, 'line', '', '<g class="li-r">' + r + '</g>' + this.T.map((t, i) => '<g transform="translate(' + X[i] + ' ' + (B - H) + ')">' + t.svg + '</g>').join('') + '<path class="li-t" pathLength="1" d="' + W.wob(R, 150, y(32), 870, y(32), 1.2) + '" fill="none" stroke-width="8" stroke-linecap="round" style="stroke:var(--main)"/>',
      [0, 10, 20, 30, 40].map(v => '<div class="tag" style="right:' + (1080 - 172) + 'px;top:' + (y(v) - 28) + 'px;font-size:46px">' + v + '</div>').join('') + W.lab(84, y(45) - 76, 200, 'ng/mL', 42) + '<div class="tag li-n" style="left:884px;top:' + (y(32) - 44) + 'px;font-size:76px;font-style:normal;font-weight:600">32</div>'
      + X.map((x, i) => '<div class="tag li-v" style="left:' + (x - 75) + 'px;top:' + (y(V[i]) + (i ? 150 : 60)) + 'px;width:150px;text-align:center;font-size:66px;font-style:normal;font-weight:600"><span style="background:var(--ground);padding:0 8px 8px">' + V[i] + '</span></div>' + W.lab(x - 140, B + 10, 280, 'laboratory ' + [2, 5][i], 46)).join(''));
    this.T.forEach(t => t.bind(this.D.root)); this.t = this.D.q('li-t')[0]; this.n = this.D.q('li-n')[0]; this.v = this.D.q('li-v'); W.src(kit, 'Binkley and others, 2004', 1470);
    this.s = W.say(kit, [['The study drew its line at 32.', .1, 3.1], ['One result falls below it, the other above.', 3.3]]);
  },
  render(t) { this.s(t); W.ink(this.t, eio(seg(t, .7, 1.7))); W.show(this.n, eo(seg(t, 1.5, 1.9)), 0); X.forEach((_, i) => { const a = 3.5 + i * 1.5; this.T[i].level(V[i] * K / H * eio(seg(t, a, a + 1.3))); W.show(this.v[i], eo(seg(t, a + 1.1, a + 1.5)), 8); }); }
});
