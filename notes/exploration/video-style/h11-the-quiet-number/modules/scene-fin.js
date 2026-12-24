const { seg, eio } = kit;
kit.scene('fin', { init(kit) { const B = [110, 800, 810, 560]; this.a = W.trace(kit, 'fna', B, W.FLAT, 9); this.b = W.trace(kit, 'fnb', B, W.CLIMB, 11, 'second'); this.K = W.fin(kit, 'The Quiet Number', this.a.svg + this.b.svg); this.a.bind(this.K.root); this.b.bind(this.K.root); }, render(t) { this.K.fin(t); this.a.set(1); this.b.set(eio(seg(t, .2, 2.8))); } });
