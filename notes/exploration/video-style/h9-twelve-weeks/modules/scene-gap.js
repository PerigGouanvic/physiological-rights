const { seg, eio, lerp } = kit;
kit.scene('gap', { init(kit) { this.L = W.LAMPS(kit, 'ga', 'gap'); this.s = W.say(kit, [['For twelve weeks, the body had been short', .1, 4], ['and the test had not said so.', 4.2]]); }, render(t, kit) { this.s(t); this.L.set(kit.start + t, 24, eio(seg(t, .7, 3.6))); } });
