const { seg, eo, eio, lerp } = kit, X = [190, 510, 830], D6 = i => [X[i % 3], i < 3 ? 1130 : 1470], TY = 590;
W.doors6 = (kit, id) => Array.from({ length: 6 }, (_, i) => { const [x, y] = D6(i); return '<g transform="translate(' + x + ' ' + y + ') scale(.6)">' + W.door(kit, id, i + 1, 1) + '</g>'; }).join('');
W.batch = c => '<g class="' + c + '">' + Array.from({ length: 10 }, (_, i) => '<path d="M' + (i * 15 - 73) + ' -26V16a6 6 0 0 0 12 0V-26Z" stroke-width="2.6" style="fill:var(--second);stroke:var(--main)"/>').join('') + '<path d="M-84 -10H84V2H-84Z" stroke-width="2.6" style="fill:var(--card);stroke:var(--main)"/></g>';
kit.scene('six', {
  init(kit) {
    this.T = Array.from({ length: 10 }, (_, i) => W.tube(kit, 'sx' + i, 42, 140));
    this.D = W.draw(kit, 'six', '', W.doors6(kit, 'sxd') + this.T.map((t, i) => '<g transform="translate(' + (510 + (i - 4.5) * 76) + ' ' + TY + ')">' + t.svg + '</g>').join('') + Array.from({ length: 6 }, () => W.batch('sx-m')).join(''));
    this.T.forEach(t => t.bind(this.D.root)); this.f = this.D.q('sxd-f'); this.m = this.D.q('sx-m'); this.s = W.say(kit, [['The same blood goes to six laboratories.', .1]]);
  },
  render(t) { this.s(t); let used = 0; for (let i = 0; i < 6; i++) { const a = .9 + i * .55, p = eio(seg(t, a, a + 1)), q = seg(t, a + 1, a + 1.35), [x, y] = D6(i); used += seg(t, a, a + .3); W.at(this.m[i], lerp(510, x, p), lerp(TY + 90, y - 74, p) + 0, 0, lerp(1, .74, p) * (1 - .3 * q)); this.m[i].style.opacity = seg(t, a, a + .15) * (1 - q); W.ajar(this.f[i], eio(seg(t, a + .1, a + .7)) * (1 - eio(seg(t, a + 1.25, a + 1.7)))); }
    this.T.forEach(o => o.level(.82 - .11 * used)); }
});
