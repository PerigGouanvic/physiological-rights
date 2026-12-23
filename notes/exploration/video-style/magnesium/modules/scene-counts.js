const { seg, eo, eio, lerp } = kit;
kit.scene('counts', {
  init(kit) {
    const R = kit.rng(21), N = 104, order = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    this.cell = new Set(order.slice(0, 55)); this.serum = new Set(order.slice(0, 8)); let s = '<svg viewBox="0 0 1080 1920">';
    for (let i = 0; i < N; i++) { const x = 100 + (i % 13) * 65, y = 712 + Math.floor(i / 13) * 84, r = 15; s += '<g><clipPath id="counts-' + i + '"><path d="M' + (x + 2) + ' ' + y + 'v46a13 13 0 0 0 26 0v-46Z"/></clipPath><rect class="counts-l" x="' + x + '" width="30" y="' + y + '" height="64" clip-path="url(#counts-' + i + ')" data-y="' + y + '" style="fill:var(--second)" opacity=".62"/>' + W.stroke('M' + (x - 4) + ' ' + y + 'h38M' + x + ' ' + y + 'v46a15 15 0 0 0 30 0v-46', 2.6) + '</g>'; }
    kit.stage.append(kit.h(W.paper(kit, 'counts')), kit.h('<div class="art">' + s + '</svg></div>'), kit.h('<div class="words" style="gap:14px"><h2 class="line">53% were low inside their blood cells.</h2><h2 class="line">The standard test found 7.7%.</h2></div>'), kit.h('<div class="tag counts-a" style="left:96px;top:1402px;font-size:64px">55 of 104</div>'), kit.h('<div class="tag counts-b" style="left:96px;top:1402px;font-size:64px">8 of 104</div>'));
    this.l = [...kit.stage.querySelectorAll('.counts-l')]; this.w = [...kit.stage.querySelectorAll('.line')]; this.a = kit.stage.querySelector('.counts-a'); this.b = kit.stage.querySelector('.counts-b');
  },
  render(t) {
    W.show(this.w[0], eo(seg(t, .05, .5))); W.show(this.w[1], eo(seg(t, 3.9, 4.4)));
    this.l.forEach((e, i) => { const d = (i % 13) * .035 + Math.floor(i / 13) * .05, down = eio(seg(t, .7 + d, 1.5 + d)), up = eio(seg(t, 4 + d, 4.8 + d)), low = this.cell.has(i) ? (this.serum.has(i) ? down : down * (1 - up)) : 0, y = +e.dataset.y + lerp(12, 50, low); e.setAttribute('y', y.toFixed(1)); });
    W.show(this.a, eo(seg(t, 1.7, 2.1)) * (1 - seg(t, 3.9, 4.2))); W.show(this.b, eo(seg(t, 5.1, 5.5)));
  },
});
