const { seg, eo, eio } = kit;
kit.scene('seven', {
  init(kit) {
    const b = this.b = W.beast(kit, 'sev', 'person', 10, 660, 800, 6), R = kit.rng(6), y = i => 1435 - (i + .5) * 108; let s = ''; for (let i = 0; i < 7; i++) s += '<g class="sev-l">' + W.stroke(W.wob(R, 520, y(i), 590, y(i)), 3) + '</g>'; for (let i = 1; i < 7; i++) s += '<g class="sev-l">' + W.stroke(W.wob(R, 300, 1435 - i * 108, 520, 1435 - i * 108, .8), 1.6, 'main', 'stroke-dasharray="7 8"') + '</g>';
    this.D = W.draw(kit, 'seven', '', b.svg + s, W.NUT.map(([n], i) => '<div class="tag sev-n" style="left:606px;top:' + (y(i) - 36) + 'px;font-size:60px;font-style:normal;font-weight:600">' + n + '</div>').join('')); b.bind(this.D.root); this.n = this.D.q('sev-n'); this.l = this.D.q('sev-l');
    this.s = W.say(kit, [['Take seven nutrients the body runs on.', .1, 4.8], ['Each time one falls short, the level drops.', 5]]);
  },
  render(t, kit) { this.s(t); this.l.forEach((e, i) => { e.style.opacity = eo(seg(t, .6 + (i % 7) * .3, 1 + (i % 7) * .3)); }); const drop = [6, 5, 3].map((_, k) => eio(seg(t, 5.8 + k * 1.1, 6.6 + k * 1.1))), miss = [6, 5, 4]; const lv = 7 - drop.reduce((a, b) => a + b, 0);
    this.n.forEach((e, i) => { const k = miss.indexOf(i), g = k < 0 ? 0 : drop[k]; W.show(e, eo(seg(t, .7 + i * .3, 1.2 + i * .3))); e.style.opacity = e.style.opacity * (1 - .68 * g); e.style.textDecoration = g > .5 ? 'line-through' : 'none'; }); this.b.set((1435 - 660 - 0) / 800 * 0 + .031 + lv * 108 / 800 * 1.0, kit.start + t); },
});
