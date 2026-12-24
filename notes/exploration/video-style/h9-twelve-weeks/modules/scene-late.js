const { seg, eio, lerp } = kit;
kit.scene('late', { init(kit) { this.L = W.LAMPS(kit, 'la', 'late'); this.s = W.say(kit, [['Week 24.', .1, 2.8], ['The blood test finally moves.', 3]]); }, render(t, kit) { this.s(t); this.L.set(kit.start + t, lerp(20, 24, eio(seg(t, .3, 4)))); } });
