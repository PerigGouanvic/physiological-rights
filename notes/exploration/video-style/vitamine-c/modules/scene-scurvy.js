const { seg, eo, eio } = kit;
kit.scene('scurvy', {
  init(kit) {
    const b = this.b = W.beast(kit, 'scu', 'person', 205, 812, 593, 6), R = kit.rng(3);
    this.D = W.draw(kit, 'scurvy', '<h2 class="line">It is calibrated to prevent scurvy,</h2><h2 class="line">not to match what the body would produce on its own,</h2>', '<g class="scu-a">' + W.stroke(W.wob(R, 110, 1405, 420, 1405), 4, 'accent') + W.stroke(W.wob(R, 590, 1405, 900, 1405), 4, 'accent') + '</g>', '<div class="tag" style="left:120px;top:1325px;font-size:58px;color:var(--accent)">no scurvy</div>'); this.D.root.querySelector('svg').insertAdjacentHTML('beforeend', b.svg); b.bind(this.D.root); this.a = this.D.root.querySelector('.scu-a'); this.t = this.D.root.querySelector('.tag');
  },
  render(t, kit) { W.show(this.D.lines[0], eo(seg(t, .1, .6))); W.show(this.D.lines[1], eo(seg(t, 3.4, 3.9))); this.b.set(.05 * eio(seg(t, .8, 1.6)) + .88 * eio(seg(t, 4, 6.4)), kit.start + t); this.a.style.opacity = eo(seg(t, 1.5, 2)); W.show(this.t, eo(seg(t, 1.6, 2.1))); },
});
