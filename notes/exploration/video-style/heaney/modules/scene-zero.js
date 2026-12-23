const { seg, eo, eio } = kit;
kit.scene('zero', {
  init(kit) { const c = this.c = W.crowd(kit, 'zer'); this.X = [150, 330, 510, 690, 870]; const pill = '<g transform="rotate(-28)"><rect x="-44" y="-19" width="88" height="38" rx="19" stroke-width="4" style="fill:var(--card);stroke:var(--main)"/><path d="M0 -19H25a19 19 0 0 1 0 38H0Z" style="fill:var(--main)" opacity=".8"/></g>';
    this.D = W.draw(kit, 'zero', '', W.floor(kit, 1290) + c.svg + this.X.map(() => '<g class="zer-p">' + pill + '</g><g class="zer-n">' + W.token('zer-t', 34) + '</g>').join(''), W.lab(80, 1400, 860, 'before the trial begins', 56)); c.bind(this.D.root); this.pp = this.D.q('zer-p'); this.nn = this.D.q('zer-n');
    for (let i = 5; i < 100; i++) c.set(i, -900, -900, 10, 0, 0); this.s = W.say(kit, [['With a new drug, everyone starts at zero.', .2, 5.9], ['With a nutrient, everyone starts somewhere.', 6.2]]); },
  render(t, kit) { this.s(t); const V = [.12, .74, .34, .97, .52]; this.X.forEach((x, i) => { const k = eo(seg(t, .3 + i * .12, 1 + i * .12)), f = eio(seg(t, 7 + i * .3, 8.8 + i * .3)), n = seg(t, 5.9, 6.4), y = 780 + Math.sin(t * 1.4 + i) * 7; this.c.set(i, x, 1290, 400, V[i] * f, k); W.at(this.pp[i], x, y); W.at(this.nn[i], x, y); this.pp[i].style.opacity = eo(seg(t, 1.4 + i * .1, 2 + i * .1)) * (1 - n); this.nn[i].style.opacity = n; }); },
});
