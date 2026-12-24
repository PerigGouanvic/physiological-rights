const { seg } = kit, H = 640;
kit.scene('struck', {
  init(kit) { this.D = W.draw(kit, 'struck', '', '<clipPath id="stk"><rect x="230" y="760" width="560" height="' + H + '"/></clipPath><rect x="230" y="760" width="560" height="' + H + '" style="fill:var(--edge)"/><g clip-path="url(#stk)"><g class="st-r">' + [0, 1, 2, 3, 0].map((k, i) => '<g transform="translate(510 ' + (760 + H * i + H + 112) + ') scale(1.98)">' + W.HEAD(k) + '</g>').join('') + '</g></g><rect x="230" y="760" width="560" height="' + H + '" fill="none" stroke-width="6" style="stroke:var(--main)"/><rect x="214" y="744" width="592" height="' + (H + 32) + '" fill="none" stroke-width="3" style="stroke:var(--main)"/>'); this.r = this.D.q('st-r')[0]; W.fake(kit); this.s = W.say(kit, [['“We were struck by the strength of the association.”', .1]]); },
  render(t) { this.s(t); const u = W.stops(t, [[1.9, 2.6], [3.4, 4.1], [4.9, 5.6]], 0); this.r.setAttribute('transform', 'translate(0 ' + (-u * H).toFixed(1) + ')'); }
});
