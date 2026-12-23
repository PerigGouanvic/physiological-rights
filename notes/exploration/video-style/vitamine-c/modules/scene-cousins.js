const { seg, eo, eio, lerp } = kit;
kit.scene('cousins', {
  init(kit) { const B = [['gorilla', 100, 640, 560], ['monkey', 620, 1090, 290]].map(([n, x, y, s], i) => W.beast(kit, 'cou' + i, n, x, y, s, i + 7)); this.l = 5; let l = ''; for (let i = 0; i < 5; i++) l += '<g class="cou-f"><path d="' + W.SHAPE.leaf + '" stroke-width="14" stroke-linejoin="round" style="fill:var(--second);stroke:var(--main)"/></g>';
    this.D = W.draw(kit, 'cousins', '<h2 class="line">and our cousins still eat.</h2>', B.map(b => b.svg).join('') + l); this.B = B.map(b => b.bind(this.D.root)); this.f = [...this.D.root.querySelectorAll('.cou-f')]; },
  render(t, kit) { W.show(this.D.lines[0], eo(seg(t, .1, .6))); this.B.forEach((b, i) => b.set(.9, kit.start + t)); this.f.forEach((e, i) => { const a = .5 + i * .8, p = eio(seg(t, a, a + .9)), x = lerp(900, 622, p), y = lerp(700, 745, p) - Math.sin(p * 3.14) * 50; e.style.opacity = t < a ? 0 : 1 - seg(p, .9, 1); e.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (p * 130 - 60).toFixed(1) + ') scale(' + lerp(.17, .1, p).toFixed(3) + ') translate(-256 -256)'); }); },
});
