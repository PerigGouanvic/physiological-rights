const { seg, eo, eio } = kit;
kit.scene('measure', {
  init(kit) { const b = this.b = W.beast(kit, 'mea', 'person', 10, 700, 760, 6), R = kit.rng(6), H = 102.6, base = 1439; let s = W.stroke(W.wob(R, 560, 720, 560, base), 4); for (let i = 0; i <= 28; i++) s += W.stroke(W.wob(R, 560, base - i * H / 4, 560 + (i % 4 ? 16 : 34), base - i * H / 4, .6), i % 4 ? 2 : 3.6);
    this.D = W.draw(kit, 'measure', '', b.svg + s, W.NUT.map(([n], i) => '<div class="tag mea-n" style="left:612px;top:' + (base - (i + .5) * H - 34) + 'px;font-size:56px;font-style:normal;font-weight:600">' + n + '</div>').join('')); b.bind(this.D.root); this.n = this.D.q('mea-n'); this.s = W.say(kit, [['You have the right to be measured as the body you are.', .1]]); },
  render(t, kit) { this.s(t); this.n.forEach((e, i) => W.show(e, eo(seg(t, 1.2 + i * .35, 1.7 + i * .35)))); this.b.set(.3 + .67 * eio(seg(t, 4.2, 7)), kit.start + t); },
});
