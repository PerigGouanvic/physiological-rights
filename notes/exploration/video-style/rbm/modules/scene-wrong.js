const { seg, eo, eio } = kit;
kit.scene('wrong', {
  init(kit) { this.p = W.plant(kit, 'wrp', 5); this.D = W.draw(kit, 'wrong', '', '<g class="wr-z">' + W.floor(kit, 1378, 8, -300, 1400) + this.p.svg + W.lens('wr-l') + '</g>'); this.p.bind(this.D.root); this.z = this.D.q('wr-z')[0]; this.l = this.D.q('wr-l')[0]; this.s = W.say(kit, [['Maybe it is the wrong question.', .1, 4.5], ['Not “does water cure this disease?”', 4.7, 8.7], ['But “is this plant dry?”', 8.89]]); },
  render(t, kit) { this.s(t); const T = kit.start + t, z = 1 + .13 * eio(seg(t, 0, 14)); this.z.setAttribute('transform', 'translate(' + 430 * (1 - z) + ' ' + 1300 * (1 - z) + ') scale(' + z + ')'); this.p.set(T, { x: 430, y: 1160, s: 1.24, d: 1, wet: .04, sap: .05 }); const k = eo(seg(t, 8.9, 10.4)); W.at(this.l, W.mix(900, 430, k), W.mix(900, 1268, k) + Math.sin(T * 1.2) * 4, 0, 1.02); this.l.style.opacity = eo(seg(t, 8.6, 9.2)); },
});
