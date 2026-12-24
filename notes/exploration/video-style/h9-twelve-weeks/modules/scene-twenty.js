const { seg, eio, lerp } = kit;
kit.scene('twenty', { init(kit) { this.L = W.LAMPS(kit, 'ty', 'twenty'); this.s = W.say(kit, [['Week 20.', .1, 2.8], ['The white cells run low.', 3]]); }, render(t, kit) { this.s(t); this.L.set(kit.start + t, lerp(12, 20, eio(seg(t, .3, 4)))); } });
