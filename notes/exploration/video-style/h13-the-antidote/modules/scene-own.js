const { seg, eo, eio, lerp } = kit;
kit.scene('own', {
  init(kit) { const b = this.b = W.beast(kit, 'owp', 'person', -40, 700, 730, 5), d = this.d = W.drip(kit, 'owd', 800, 650, [452, 1160]); this.D = W.draw(kit, 'own', '', W.floor(kit, 1412) + b.svg + d.svg + Array.from({ length: 6 }, () => '<g class="ow-t">' + W.token('ow-k', 26) + '</g>').join('')); b.bind(this.D.root); d.bind(this.D.root); this.t = this.D.q('ow-t'); this.p = this.D.q('owd-f')[0]; this.s = W.say(kit, [['In an emergency, medicine gives the body its own materials.', .1]]); },
  render(t, kit) { this.s(t); const T = kit.start + t; this.d.set(T, 1, .55 - .25 * seg(t, 0, 7)); this.b.set(.25 + .72 * eio(seg(t, .8, 6)), T); const L = this.p.getTotalLength(); this.t.forEach((e, i) => { const u = (t * .3 + i / 6) % 1, q = this.p.getPointAtLength(L * u); W.at(e, q.x, q.y, 0, 1); e.style.opacity = eo(seg(t, .3, .8)) * Math.min(1, u * 8, (1 - u) * 8); }); }
});
