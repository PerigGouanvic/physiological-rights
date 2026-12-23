const { seg, eo, eio } = kit;
kit.scene('answer', {
  init(kit) { const r = this.r = W.beast(kit, 'anr', 'rat', 0, 940, 540, 2), h = this.h = W.hand(kit, 'anh'); this.D = W.draw(kit, 'answer', '', W.cloud(kit, 'anc', 300, 830, .62) + r.svg + '<g class="an-h">' + h.svg + '</g>'); r.bind(this.D.root); h.bind(this.D.root); h.set(0); this.c = this.D.q('anc')[0]; this.g = this.D.q('an-h')[0]; this.s = W.say(kit, [['When life gets harder, a rat can answer from within.', .1, 4], ['What do we answer with?', 4.2]]); },
  render(t, kit) { this.s(t); this.c.style.opacity = eo(seg(t, .3, 1)); this.c.setAttribute('transform', 'translate(' + (-30 + 34 * eo(seg(t, .3, 7))).toFixed(1) + ' 0)'); this.r.set(.3 + .66 * eio(seg(t, 1.3, 3.8)), kit.start + t); const p = eo(seg(t, 3.9, 4.8)); this.g.style.opacity = p; W.at(this.g, 750, 1180 + 60 * (1 - p), 6, 1.05); }
});
