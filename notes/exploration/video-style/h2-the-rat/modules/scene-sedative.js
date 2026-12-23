const { seg, eo, eio, lerp } = kit, X = [20, 325, 630];
kit.scene('sedative', {
  init(kit) { const B = this.B = X.map((x, i) => W.beast(kit, 'sd' + i, 'rat', x, 930, 330, i + 2));
    const sp = '<g class="sd-s"><path d="M34 -6L170 -74" stroke-width="13" stroke-linecap="round" style="stroke:var(--main)"/><path d="M34 -6L170 -74" stroke-width="5" stroke-linecap="round" style="stroke:var(--card)"/><ellipse rx="42" ry="19" stroke-width="4.5" style="fill:var(--card);stroke:var(--main)"/><ellipse class="sd-d" rx="30" ry="10" style="fill:var(--main)"/></g>';
    this.D = W.draw(kit, 'sedative', '', W.floor(kit, 1246) + B.map(b => b.svg).join('') + X.map(() => sp).join(''), W.lab(80, 1330, 860, 'the drug: Chloretone', 52)); B.forEach(b => b.bind(this.D.root)); this.p = this.D.q('sd-s'); this.d = this.D.q('sd-d'); this.l = this.D.q('tag')[0]; W.src(kit, 'Burns, Mosbach and Schulenberg, 1954', 1480); this.s = W.say(kit, [['Then they gave three rats a sedative.', .1]]); },
  render(t, kit) { this.s(t); W.show(this.l, eo(seg(t, 1.2, 1.7))); this.B.forEach((b, i) => { b.set(.85, kit.start + t); const a = .8 + i * .75, p = eio(seg(t, a, a + .8)), q = eio(seg(t, a + 1.3, a + 2)); W.at(this.p[i], X[i] + lerp(400, 282, p) + 110 * q, lerp(820, 1012, p) - 150 * q); this.p[i].style.opacity = seg(t, a, a + .25) * (1 - q); this.d[i].style.opacity = 1 - seg(t, a + 1, a + 1.25); }); }
});
