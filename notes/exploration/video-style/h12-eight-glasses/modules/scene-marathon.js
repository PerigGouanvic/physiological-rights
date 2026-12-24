const { seg, eo, eio, ei, lerp } = kit, PALE = [4, 11, 18, 27, 33, 36, 45, 52, 58, 64, 71, 86, 93];
W.runner = (kit, id) => W.sticks(kit, id, [[20, -150, -80, -106, 38], [-80, -106, -128, -26, 34], [-5, 20, -60, 140, 58], [-60, 140, -186, 150, 44], [-186, 150, -204, 100, 34], [52, -252, 52, -251, 94], [30, -160, 0, 10, 94], [10, 20, 122, 66, 58], [122, 66, 100, 196, 46], [100, 200, 150, 206, 34], [40, -150, 118, -80, 38], [118, -80, 188, -142, 34]], [-240, -310, 480, 560]);
kit.scene('marathon', {
  init(kit) { const c = this.c = W.crowd(kit, 'ma', 100), r = this.r = W.runner(kit, 'mar'); this.g = Array.from({ length: 8 }, (_, i) => W.glass(kit, 'mg' + i, .62));
    this.D = W.draw(kit, 'marathon', '', '<g class="ma-a">' + c.svg + '</g><g class="ma-b">' + W.floor(kit, 1408) + '<g class="ma-run">' + r.svg + '</g>' + this.g.map(g => g.svg).join('') + '</g>'); c.bind(this.D.root); r.bind(this.D.root); this.g.forEach(g => g.bind(this.D.root)); r.set(.97); [this.a, this.b, this.m] = ['ma-a', 'ma-b', 'ma-run'].map(k => this.D.q(k)[0]); this.w = this.D.root.querySelector('.mar g[clip-path] rect:last-of-type').parentNode;
    W.src(kit, 'Almond and others, 2005', 1480); this.s = W.say(kit, [['At the Boston Marathon that year, 13 percent of the runners tested', .1, 4.4], ['had too little sodium in their blood.', 4.6, 7.8], ['Drinking more than three litres was a warning sign.', 8]]); },
  render(t, kit) { this.s(t); const T = kit.start + t, q = eio(seg(t, 7.6, 8.3)); this.a.style.opacity = 1 - q; this.b.style.opacity = q;
    for (let i = 0; i < 100; i++) { const [x, y] = W.grid(i), k = PALE.indexOf(i), p = k < 0 ? 0 : eio(seg(t, 2 + k * .14, 2.8 + k * .14)); this.c.set(i, x, y, 66, .95 - .82 * p, eo(seg(t, .2 + i * .008, .5 + i * .008))); }
    W.at(this.m, 430, 1140 - 12 * Math.abs(Math.sin(T * 5)), 0, 1.12); this.w.style.opacity = 1 - .72 * eio(seg(t, 9, 12.4));
    this.g.forEach((g, i) => { const a = 8.7 + i * .42, p = eio(seg(t, a, a + .5)); g.set(lerp(1150, 740 + (i % 2) * 130, p), 1350 - Math.floor(i / 2) * 142, 0, .9); g.g.style.opacity = p > 0 ? 1 : 0; }); }
});
