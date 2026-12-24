const { seg, eo, eio, lerp } = kit, B = [490, 800, 420, 420];
kit.scene('thin', {
  init(kit) { const b = this.b = W.bone(kit, 'thb'), l = this.l = W.trace(kit, 'thl', B, () => .72, 9); this.D = W.draw(kit, 'thin', '', '<g transform="translate(240 1035) scale(.86)">' + b.svg + '</g>' + W.axes(kit, 'thx', B) + [0, 10, 20].map(v => W.stroke('M' + (B[0] + v * 21) + ' 1220V1238', 4) + W.txt(v, B[0] + v * 21, 1288, 50)).join('') + l.svg + '<circle class="th-o" r="14" style="fill:var(--main)"/>', W.lab(520, 830, 390, 'calcium in the blood', 44) + W.lab(520, 948, 390, '2.35', 66, 'font-style:normal;font-weight:600') + W.lab(490, 1310, 420, 'years', 46)); b.bind(this.D.root); l.bind(this.D.root); this.o = this.D.q('th-o')[0]; W.src(kit, 'A diagram, not data', 1480);
    this.s = W.say(kit, [['A skeleton can thin for twenty years', .1, 4.6], ['while the number stays perfect.', 4.8]]); },
  render(t) { this.s(t); const p = seg(t, .6, 8.6); this.b.set(p); const q = this.l.set(p); W.at(this.o, q[0], q[1]); }
});
