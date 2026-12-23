const { seg, eo, eio, lerp } = kit;
kit.scene('study', {
  init(kit) {
    const R = kit.rng(9), x = 90, y = 690, w = 830, h = 730; kit.stage.append(kit.h(W.paper(kit, 'study')));
    const shot = kit.assets.has('study.png'), L = (a, b, c, d, s) => W.stroke(W.wob(R, a, b, c, d), s);
    this.c = kit.h('<div class="art" style="transform-origin:500px 1060px"><svg viewBox="0 0 1080 1920"><defs><clipPath id="study-sh"><path d="M' + (x + w) + ' ' + (y + 22) + 'h22v' + h + 'h-' + w + 'v-22h' + (w - 22) + 'Z"/></clipPath></defs>' + W.hatch(R, x, y, w + 22, h + 22, 7, 1.7, 'study-sh') + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="fill:var(--card)"/>' + L(x, y, x + w, y, 3.6) + L(x + w, y, x + w, y + h, 3.6) + L(x + w, y + h, x, y + h, 3.6) + L(x, y + h, x, y, 3.6) + '</svg>'
      + (shot ? '<img src="' + kit.assets.url('study.png') + '" style="position:absolute;left:104px;top:704px;width:802px;height:702px;object-fit:contain">'
        : '<div style="position:absolute;left:138px;top:752px;width:740px;display:flex;flex-direction:column;gap:30px"><p class="cite" style="font-size:44px;font-style:italic;font-weight:500;color:var(--accent)">American Heart Journal, 1986</p><p class="cite" style="font-size:72px;line-height:1.08;font-weight:600">Low blood mononuclear cell magnesium in intensive cardiac care unit patients</p><p class="cite" style="font-size:46px;font-weight:500">E Ryzen, U Elkayam, R K Rude</p></div>') + '</div>');
    kit.stage.append(this.c, kit.h('<div class="words"><h2 class="line">For example, in a study of 104 cardiac care patients,</h2></div>')); this.w = kit.stage.querySelector('.line');
  },
  render(t) { W.show(this.w, eo(seg(t, .3, .8))); const p = eo(seg(t, 0, 1.2)); this.c.style.transform = 'translateY(' + lerp(70, 0, p).toFixed(2) + 'px) rotate(' + lerp(3, 1.4, p).toFixed(3) + 'deg)'; },
});
