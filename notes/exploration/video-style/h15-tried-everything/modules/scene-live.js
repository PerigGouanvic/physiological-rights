const { seg, eo, eio, lerp } = kit;
kit.scene('live', {
  init(kit) { const a = this.a = W.beast(kit, 'lia', 'person', 20, 740, 660, 6), h = this.h = W.beast(kit, 'lih', 'person', 500, 860, 540, 2);
    this.D = W.draw(kit, 'live', '', W.floor(kit, 1383) + '<g class="li-h"><g>' + W.rays(kit, 'li-r', 770, 1130, 215, 330, 150, 390, 17) + '</g>' + h.svg + W.ital('a healer', 770, 1476, 56, '', 'main', 'middle') + '</g>' + a.svg + W.tok('li-t', 92, 'B12', 66)); a.bind(this.D.root); h.bind(this.D.root); this.H = this.D.q('li-h')[0]; this.r = this.D.q('li-r'); this.t = this.D.q('li-t')[0];
    this.s = W.say(kit, [['You can live a hundred years without a healer.', .1, 4.3], ['No one lives without vitamin B12.', 4.5]]); },
  render(t, kit) { this.s(t); const T = kit.start + t, g = eio(seg(t, 2, 3.4)); this.H.style.opacity = 1 - g; this.H.setAttribute('transform', 'translate(' + (g * 170).toFixed(1) + ' 0)'); this.h.set(.02, T); this.r.forEach((e, i) => { W.ink(e, eo(seg(t, .3 + i * .03, .8 + i * .03))); e.style.opacity = .75 + .25 * Math.sin(T * 3 + i); });
    const m = eio(seg(t, 5.1, 6.5)); this.a.set(lerp(.96, .06, eio(seg(t, 5.6, 8.6))), T); W.at(this.t, lerp(350, 770, m), lerp(1080, 1010, m) - Math.sin(m * Math.PI) * 90, m * 10, 1); }
});
