const { seg, eo, eio } = kit, LOW = [1, 2, 4, 5, 7, 9, 10, 12, 13, 16, 18, 19, 21, 23], ONE = 12;
W.P25 = i => [160 + (i % 5) * 172, 832 + Math.floor(i / 5) * 146]; W.LOW = LOW; W.ONE = ONE;
W.k25 = (kit, id, id2, text, more = '', html = '') => { const c = W.crowd(kit, id, 25), D = W.draw(kit, id2, '', c.svg + more, html); c.bind(D.root); W.src(kit, 'Dørup and others, BMJ, 1988', 1480); const s = W.say(kit, text); return { D, s, set(f, op = () => 1) { for (let i = 0; i < 25; i++) c.set(i, ...W.P25(i), 134, f(i), op(i)); } }; };
kit.scene('biopsy', {
  init(kit) { this.K = W.k25(kit, 'bio', 'biopsy', [['In 1988, researchers took muscle samples', .1, 3.5], ['from 25 patients on diuretics.', 3.7]]); },
  render(t) { this.K.s(t); this.K.set(() => .92, i => eo(seg(t, .4 + i * .09, .8 + i * .09))); }
});
