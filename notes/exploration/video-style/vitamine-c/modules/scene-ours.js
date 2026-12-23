const { seg, eo, eio } = kit;
kit.scene('ours', {
  init(kit) {
    const X = [95, 435, 710], R = kit.rng(9), G = this.G = X.map((x, i) => W.glass(kit, 'our' + i, x, 1290, 205, 515, 8 + i)), B = this.B = ['goat', 'gorilla', 'person'].map((n, i) => W.beast(kit, 'oub' + i, n, X[i] + 40, 640, 125, i + 2)), big = 'font-weight:600;font-style:normal';
    let lost = ''; for (let k = -300; k < 260; k += 12) lost += W.stroke(W.wob(R, X[1] + k, 1290 - 6 * W.GRAM, X[1] + k + 300, 1290 - 6 * W.GRAM + 300, 1), 1.7); const top = 1290 - 6 * W.GRAM, in6 = 1290 - 4 * W.GRAM;
    const loss = '<clipPath id="our-x"><rect x="' + (X[1] + 3) + '" y="' + top + '" width="199" height="' + (in6 - top) + '"/></clipPath><g class="our-x"><rect x="' + (X[1] + 3) + '" y="' + top + '" width="199" height="' + (in6 - top) + '" style="fill:var(--ground)"/><g clip-path="url(#our-x)" opacity=".6">' + lost + '</g></g>';
    this.D = W.draw(kit, 'ours', '<h2 class="line">Our recommended intake is 75 to 90 milligrams.</h2>', G.map(g => g.svg).join('') + loss + B.map(b => b.svg).join('') + '<path class="our-l" d="' + W.wob(R, 368, 575, 368, 1490) + '" fill="none" stroke-width="4" stroke-dasharray="16 13" style="stroke:var(--main)"/>',
      W.lab(50, 568, 295, 'into the blood', 50, big + ';color:var(--accent)') + W.lab(400, 568, 550, 'through the gut', 50, big + ';color:var(--accent)')
      + W.lab(50, 1308, 295, '2 to 13 grams', 48, big) + W.lab(395, 1308, 285, '2 to 6 grams', 48, big) + W.lab(675, 1308, 275, '0.09 gram', 48, big) + W.lab(50, 1375, 295, 'made by the liver, none lost', 42) + W.lab(395, 1375, 285, 'eaten, part of it lost', 42) + W.lab(675, 1375, 275, 'what we are told to eat', 42) + W.lab(445, 1078, 185, 'lost', 46, 'background:var(--ground);width:110px;left:482px;padding-bottom:6px'));
    const w1 = kit.h('<div class="words"><h2 class="line">A gram from the liver is not a gram from the plate.</h2></div>'); kit.stage.append(w1); this.w1 = w1.children[0];
    G.concat(B).forEach(g => g.bind(this.D.root)); this.t = [...this.D.root.querySelectorAll('.tag')]; this.x = this.D.root.querySelector('.our-x'); this.ln = this.D.root.querySelector('.our-l');
  },
  render(t, kit) {
    const T = kit.start + t; W.show(this.w1, eo(seg(t, .1, .6))); if (t > 5.9) this.w1.style.opacity = 1 - seg(t, 5.9, 6.25); W.show(this.D.lines[0], eo(seg(t, 6.3, 6.8))); this.ln.style.opacity = eo(seg(t, .1, .6));
    this.G[0].set(2 * eio(seg(t, .5, 1.4)), 13.3 * eio(seg(t, .5, 2.4))); this.G[1].set(2 * eio(seg(t, 2.6, 3.4)), 6 * eio(seg(t, 2.6, 3.9))); this.G[2].set(.09 * eio(seg(t, 6.4, 7)));
    this.x.style.opacity = eo(seg(t, 4.3, 5)); this.B[0].set(.86, T); this.B[1].set(.86, T); this.B[2].set(.02 * seg(t, 6.4, 7), T);
    [.1, 2.3, 1.6, 3.4, 6.9, 1.9, 4.4, 7.3, 4.6].forEach((a, i) => W.show(this.t[i], eo(seg(t, a, a + .5))));
  },
});
