const { seg, eo, eio, lerp } = kit;
kit.scene('germs', { init(kit) { this.H = W.hyg(kit, 'ge', 'germs'); this.s = W.say(kit, [['Then came the germs,', .1, 3], ['and a war against contagion that was won.', 3.2]]); },
  render(t, kit) { this.s(t); const p = eio(seg(t, 3, 7.6)); this.H.set(kit.start + t, { r: lerp(400, 150, p), spread: lerp(264, 326, eio(seg(t, 3.4, 7.6))), items: i => 1 - .72 * eio(seg(t, 4 + i * .45, 5.2 + i * .45)), germs: i => eo(seg(t, .4 + i * .09, .8 + i * .09)) * (1 - seg(t, 3.4 + ((i * 7) % W.GERM) * .23, 3.7 + ((i * 7) % W.GERM) * .23)) }); } });
