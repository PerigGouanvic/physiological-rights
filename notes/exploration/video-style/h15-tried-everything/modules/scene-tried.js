const { seg, eo, eio } = kit;
kit.scene('tried', {
  init(kit) { const n = this.n = W.note(kit, 'tr', 230, 660), L = W.wide(W.TRIED[2], n.S), b = n.by(2); this.D = W.draw(kit, 'tried', '', '<g transform="rotate(-2 510 1040)">' + n.svg + '<ellipse class="tr-o" pathLength="1" cx="' + (n.x + 60 + L / 2) + '" cy="' + (b - 26) + '" rx="' + (L / 2 + 62) + '" ry="78" fill="none" stroke-width="9" stroke-linecap="round" style="stroke:var(--second)"/></g>'); n.bind(this.D.root); this.o = this.D.q('tr-o')[0];
    this.s = W.say(kit, [['“I’ve tried everything.”', .1, 4.9], ['One of these is not like the others.', 5.1]]); },
  render(t) { this.s(t); W.TRIED.forEach((_, i) => { const a = .7 + i * .95; this.n.write(i, eio(seg(t, a, a + .55))); this.n.strike(i, eio(seg(t, a + .6, a + .85)) ); }); W.ink(this.o, eio(seg(t, 6, 6.9))); }
});
