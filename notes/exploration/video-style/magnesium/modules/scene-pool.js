const { seg, eio, eo } = kit;
kit.scene('pool', {
  init(kit) { this.P = W.scene(kit, 'pool', '<h2 class="line">Picture an enormous pool and a tiny tap.</h2>'); },
  render(t, kit) { W.show(this.P.lines[0], eo(seg(t, .3, .8))); const f = eio(seg(t, 1.3, 3.5));
    this.P.set({ T: kit.start + t, draw: seg(t, .1, 2.3), level: f, flow: seg(t, 3.2, 3.55), tube: eo(seg(t, 3.5, 4.4)) }); },
});
