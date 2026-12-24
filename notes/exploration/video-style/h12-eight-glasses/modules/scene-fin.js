const { seg, eio } = kit;
kit.scene('fin', { init(kit) { this.g = W.glass(kit, 'fng', 2.6); this.K = W.fin(kit, 'Eight Glasses', this.g.svg + W.floor(kit, 1340)); this.g.bind(this.K.root); }, render(t) { this.K.fin(t); this.g.set(510, 1100, 0, .3 + .5 * eio(seg(t, .2, 3))); } });
