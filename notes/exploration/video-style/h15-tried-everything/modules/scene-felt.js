const { seg, eo } = kit;
kit.scene('felt', {
  init(kit) { const c = this.c = W.crowd(kit, 'fe', 6), B = this.B = [[90, 700], [390, 700], [690, 700], [90, 1070], [390, 1070], [690, 1070]]; this.D = W.draw(kit, 'felt', '', c.svg + B.map(([x, y], i) => '<g class="fe-b">' + W.bubble('fe-x' + i, x, y, 240, 92, x + 92, y + 132) + W.txt('“I’m fine.”', x + 120, y + 62, 48) + '</g>').join('')); c.bind(this.D.root); this.b = this.D.q('fe-b'); W.src(kit, 'Fischer and others, 2007', 1480);
    this.s = W.say(kit, [['None of them felt a thing.', .1, 3.6], ['They did not need to believe in choline to run short of it.', 3.8]]); },
  render(t) { this.s(t); for (let i = 0; i < 6; i++) { const a = .4 + i * .22; this.c.set(i, this.B[i][0] + 100, this.B[i][1] + 345, 200, .16, eo(seg(t, 0, .4))); this.b[i].style.opacity = eo(seg(t, a, a + .35)); } }
});
