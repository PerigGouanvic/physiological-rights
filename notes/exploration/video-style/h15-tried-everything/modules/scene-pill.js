const { seg, eo, ei, eio, lerp } = kit;
kit.scene('pill', {
  init(kit) { this.D = W.draw(kit, 'pill', '', W.stroke(W.wob(kit.rng(8), 510, 690, 510, 1400, 2), 3, 'dash', 'stroke-dasharray="14 12"') + W.caps('pi-a', 'iron', 1.15) + W.caps('pi-b', 'iron', 1.15) + W.stamp('pi-m', 'MEDICINE', 380, 58) + W.stamp('pi-n', 'ALTERNATIVE', 400, 48, 'main'), W.slip('pi-s', 90, 700, 370, 'Blood test', [['Iron', 'low']], 110, 62) + '<svg viewBox="0 0 1080 1920"><g class="pi-l">' + W.lens('pi-g') + '</g></svg>'); const q = c => this.D.q(c)[0]; this.a = q('pi-a'); this.b = q('pi-b'); this.m = q('pi-m'); this.n = q('pi-n'); this.sl = q('pi-s'); this.l = q('pi-l'); W.src(kit, 'Wieland and others, 2011', 1480);
    this.s = W.say(kit, [['A doctor finds you low in iron and gives you iron.', .1, 5.2], ['You take the same iron on your own.', 5.4, 9.4], ['Same pill. The difference is that someone looked.', 9.6]]); },
  render(t) { this.s(t); W.show(this.sl, eo(seg(t, .5, 1))); const p = eo(seg(t, 1.8, 2.4)); W.at(this.a, 278, lerp(1000, 1070, p), -12, 1); this.a.style.opacity = p; W.thud(this.m, 278, 1300, ei(seg(t, 3.3, 3.65)), -6);
    const r = eo(seg(t, 5.8, 6.4)); W.at(this.b, 742, lerp(1000, 1070, r), -12, 1); this.b.style.opacity = r; W.thud(this.n, 742, 1300, ei(seg(t, 7.3, 7.65)), 5);
    const g = eio(seg(t, 10.8, 12)); W.at(this.l, lerp(1240, 385, g), lerp(900, 852, g), 0, .8); this.l.style.opacity = t > 10.7 ? 1 : 0; }
});
