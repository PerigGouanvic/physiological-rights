const { seg, eo, eio, lerp } = kit;
kit.scene('polite', {
  init(kit) { const b = this.b = W.beast(kit, 'pob', 'person', 0, 700, 700, 6), Q = this.Q = ['which one?', 'how much?', 'is one missing?'];
    this.D = W.draw(kit, 'polite', '', W.floor(kit, 1381) + b.svg + W.bottle('po-f', 'vitamins', '', 1) + '<g class="po-m">' + W.medal(kit, 'po-i') + '</g>' + Q.map((q, i) => W.ital(q, 600, 880 + i * 150, 74, 'class="po-q"', 'accent')).join('')); b.bind(this.D.root); this.f = this.D.q('po-f')[0]; this.m = this.D.q('po-m')[0]; this.q = this.D.q('po-q');
    this.s = W.say(kit, [['“You can take them. They probably won’t do you any harm.”', .1, 5], ['It is how we speak to someone wearing a Saint Christopher medal.', 5.2, 9.9], ['Often, no one asks whether anything is missing.', 10.1]]); },
  render(t, kit) { this.s(t); const T = kit.start + t, m = eio(seg(t, 5.3, 6.4)), c = seg(t, 6, 6.5); this.b.set(.3, T); W.at(this.f, lerp(760, 350, m), lerp(1378, 1220, m) - Math.sin(m * Math.PI) * 60, 0, lerp(1.25, .5, m)); this.f.style.opacity = eo(seg(t, .4, .9)) * (1 - c); W.at(this.m, 350, 1090, Math.sin(T * 2.1) * 4 * (1 - seg(t, 8, 14) * .7), 1); this.m.style.opacity = c;
    this.q.forEach((e, i) => { const a = 10.6 + i * .8; e.style.opacity = eo(seg(t, a, a + .5)) * (1 - .72 * seg(t, a + 1.3, a + 2)); }); }
});
