const { seg, eo, eio, lerp } = kit;
kit.scene('drain', {
  init(kit) { const P = this.P = W.scene(kit, 'drain', '<h2 class="line">When it runs low, the body draws on bone and muscle to refill the tap.</h2>'); this.n = W.names(P); this.b = P.tag('blood', '', 'right:284px;top:1360px'); },
  render(t, kit) { const P = this.P, level = lerp(1, .17, eio(seg(t, 1.4, 5.4))), tube = 1 - .45 * (eio(seg(t, .5, 1.3)) - eio(seg(t, 1.7, 3.1))); P.set({ T: kit.start + t, level, tube, high: 1 }); W.show(P.lines[0], eo(seg(t, .05, .5))); this.n.forEach(n => W.nameAt(n, P, level)); },
});
