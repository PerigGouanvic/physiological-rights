const { seg, eo, eio, lerp } = kit;
kit.scene('empty', {
  init(kit) { this.P = W.scene(kit, 'empty', '<h2 class="line">The tap is open, the pool is empty.</h2>'); this.n = W.names(this.P); },
  render(t, kit) { const P = this.P, level = lerp(.17, .1, eio(seg(t, .4, 3.4))); P.set({ T: kit.start + t, level, high: 1 }); W.show(P.lines[0], eo(seg(t, .3, .8))); this.n.forEach(n => W.nameAt(n, P, level)); },
});
