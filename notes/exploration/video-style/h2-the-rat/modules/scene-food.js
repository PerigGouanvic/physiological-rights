const { seg, eo, eio } = kit;
kit.scene('food', {
  init(kit) { const b = this.b = W.beast(kit, 'fd', 'rat', 10, 690, 700, 2), R = kit.rng(4), bowl = 'M-190 0H190C186 110 90 158 0 158S-186 110 -190 0Z'; let h = ''; for (let k = -340; k < 200; k += 12) h += W.stroke(W.wob(R, k, 0, k + 158, 158, 1), 1.6);
    this.D = W.draw(kit, 'food', '', W.floor(kit, 1352) + b.svg + '<g class="fd-b" transform="translate(760 1176)"><clipPath id="fd-k"><path d="' + bowl + '"/></clipPath><path d="' + bowl + '" style="fill:var(--card)"/><g clip-path="url(#fd-k)" opacity=".55">' + h + '</g><path d="' + bowl + '" fill="none" stroke-width="5" style="stroke:var(--main)"/><ellipse rx="190" ry="34" stroke-width="5" style="fill:var(--card);stroke:var(--main)"/><ellipse rx="164" ry="23" stroke-width="2" style="fill:#fff;stroke:var(--dash)"/></g>', W.lab(570, 1062, 380, 'milk', 56)); b.bind(this.D.root); this.g = [this.D.q('fd-b')[0], this.D.q('tag')[0]];
    W.src(kit, 'Burns, Mosbach and Schulenberg, 1954', 1480); this.s = W.say(kit, [['There was almost no vitamin C in their food.', .1, 4.4], ['They made it themselves.', 4.6]]); },
  render(t, kit) { this.s(t); this.g.forEach((e, i) => { e.style.opacity = eo(seg(t, .5 + i * .5, 1 + i * .5)); }); this.b.set(.12 + .84 * eio(seg(t, 4.4, 6.8)), kit.start + t); }
});
