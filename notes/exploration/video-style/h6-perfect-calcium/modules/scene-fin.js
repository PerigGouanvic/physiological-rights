const { seg, eio } = kit;
kit.scene('fin', { init(kit) { this.b = W.bone(kit, 'fnb'); this.K = W.fin(kit, 'The Perfect Calcium', '<g transform="translate(510 1080) rotate(90) scale(.86)">' + this.b.svg + '</g>'); this.b.bind(this.K.root); }, render(t) { this.K.fin(t); this.b.set(1 - eio(seg(t, .3, 2.8))); } });
