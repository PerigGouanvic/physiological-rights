const { seg, eo, eio, lerp } = kit;
kit.scene('leaf', {
  init(kit) {
    const b = this.b = W.beast(kit, 'lea', 'gorilla', 90, 800, 560, 7), N = 7; let l = ''; for (let i = 0; i < N; i++) l += '<g class="lea-f"><path d="' + W.SHAPE.leaf + '" stroke-width="14" stroke-linejoin="round" style="fill:var(--second);stroke:var(--main)"/></g>';
    const br = W.beast(kit, 'leb', 'branch', 620, 690, 330, 3); this.br = br;
    this.D = W.draw(kit, 'leaf', '<h2 class="line">They eat it leaf by leaf, so it is always in their body.</h2>', '<g transform="translate(1570 0) scale(-1 1)">' + br.svg + '</g>' + b.svg + l); b.bind(this.D.root); br.bind(this.D.root); this.f = [...this.D.root.querySelectorAll('.lea-f')];
  },
  render(t, kit) {
    W.show(this.D.lines[0], eo(seg(t, .1, .6))); this.br.set(1, 0); let lv = .3; const every = 1.05;
    this.f.forEach((e, i) => { const a = .7 + i * every, p = eio(seg(t, a, a + .9)), x = lerp(820, 612, p), y = lerp(930, 905, p) - Math.sin(p * Math.PI) * 70, s = lerp(.17, .1, p); e.style.opacity = t < a ? 0 : 1 - seg(p, .9, 1); e.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (p * 130 - 60).toFixed(1) + ') scale(' + s.toFixed(3) + ') translate(-256 -256)'); lv += (i < 4 ? .15 : .055) * eo(seg(t, a + .85, a + 1.35)); });
    lv -= .05 * Math.max(0, Math.min(t - 5, 4)); this.b.set(Math.max(.2, lv), kit.start + t);
  },
});
