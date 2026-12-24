const { seg, eio, lerp } = kit;
kit.scene('twelve', { init(kit) { this.L = W.LAMPS(kit, 'tw', 'twelve'); this.s = W.say(kit, [['Week 12.', .1, 2.8], ['An immune signal has already weakened.', 3]]); }, render(t, kit) { this.s(t); this.L.set(kit.start + t, 12 * eio(seg(t, .3, 4.6))); } });
