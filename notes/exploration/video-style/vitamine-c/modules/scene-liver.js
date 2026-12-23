const { seg, eo, eio, ei } = kit;
kit.scene('liver', {
  init(kit) {
    const R = kit.rng(31), b = W.beast(kit, 'liv', 'liver', 200, 520, 580, 3); let v = '';
    const wall = y => { let d = 'M-20 ' + y; for (let x = 10; x <= 1100; x += 30) d += 'L' + x + ' ' + (y + Math.sin(x * .012) * 9 + R() * 2).toFixed(1); return d; };
    for (const y of [1240, 1430]) v += W.stroke(wall(y), 4.4); for (let x = -10; x < 1090; x += 13) v += W.stroke(W.wob(R, x, 1226 + Math.sin(x * .012) * 9, x + 14, 1240 + Math.sin(x * .012) * 9, .8), 1.6) + W.stroke(W.wob(R, x, 1432 + Math.sin(x * .012) * 9, x + 14, 1446 + Math.sin(x * .012) * 9, .8), 1.6);
    let flow = ''; for (let i = 0; i < 9; i++) flow += '<path class="liv-f" d="' + W.ripple(R, -400, 1500, 1262 + i * 19, 4, .9) + '" fill="none" stroke-width="2.4" stroke-linecap="round" style="stroke:var(--accent)"/>';
    let dr = ''; for (let i = 0; i < 6; i++) dr += '<path class="liv-d" d="M0 -20C5 -8 13 0 13 10a13 13 0 0 1 -26 0C-13 0 -5 -8 0 -20Z" stroke-width="2.6" style="fill:var(--second);stroke:var(--main)"/>';
    this.D = W.draw(kit, 'liver', '<h2 class="line">The liver sends it straight into the blood, like a slow drip.</h2>', '<rect class="liv-t" x="0" y="1244" width="1080" height="186" style="fill:var(--second)" opacity="0"/>' + flow + v + dr + b.svg, W.lab(60, 1340, 0, '') + '<div class="tag chip" style="left:430px;top:1306px;font-size:62px">blood</div>');
    this.b = b.bind(this.D.root); const q = c => [...this.D.root.querySelectorAll('.' + c)]; this.f = q('liv-f'); this.d = q('liv-d'); this.t = q('liv-t')[0];
  },
  render(t, kit) {
    W.show(this.D.lines[0], eo(seg(t, .1, .6))); this.b.set(.93, kit.start + t); const T = Math.max(0, t - .8);
    this.d.forEach((e, i) => { const c = 1.5, k = (T + i * c / 3) / c, n = Math.floor(k), p = k - n, lane = i % 3, x = [400, 470, 540][lane], on = i < 3 && T > 0 && n >= 0; const y = 985 + 270 * ei(Math.max(0, (p - .25) / .75)); e.style.opacity = on ? Math.min(1, p * 5) * (p > .97 ? 0 : 1) : 0; e.setAttribute('transform', 'translate(' + x + ' ' + y.toFixed(1) + ') scale(' + Math.min(1.35, .4 + p * 4).toFixed(2) + ')'); });
    const fill = eio(seg(t, 1.6, 5)); this.t.setAttribute('opacity', (.24 * fill).toFixed(3)); this.f.forEach((e, i) => { e.style.opacity = eo(seg(t, 1.6 + (i * 4 % 9) * .35, 2.4 + (i * 4 % 9) * .35)); e.setAttribute('transform', 'translate(' + (-380 + (t * (46 + i % 3 * 7)) % 380).toFixed(1) + ' 0)'); });
  },
});
