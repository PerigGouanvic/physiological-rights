const { seg, eo, eio, ei, lerp } = kit;
kit.scene('cross', {
  init(kit) {
    const R = kit.rng(17), b = this.b = W.beast(kit, 'crl', 'liver', 70, 610, 400, 3), wall = (y, a, z) => { let d = 'M' + a + ' ' + y; for (let x = a + 30; x <= z; x += 30) d += 'L' + x + ' ' + (y + Math.sin(x * .012) * 7 + R() * 2).toFixed(1); return d; };
    let v = W.stroke(wall(1290, -20, 1100), 4.4) + W.stroke(wall(1450, -20, 1100), 4.4), flow = ''; for (let x = -10; x < 1090; x += 13) v += W.stroke(W.wob(R, x, 1452 + Math.sin(x * .012) * 7, x + 14, 1466 + Math.sin(x * .012) * 7, .8), 1.6);
    for (let i = 0; i < 8; i++) flow += '<path class="cro-f" d="' + W.ripple(R, -400, 1500, 1310 + i * 18, 4, .9) + '" fill="none" stroke-width="2.4" stroke-linecap="round" style="stroke:var(--accent)"/>';
    // the gut: down, then along; three narrow doors in its lower wall
    const D = this.D0 = [690, 800, 910]; let g = W.stroke('M560 600V1010Q560 1100 650 1100H' + (D[0] - 13) + D.map((d, i) => 'M' + (d + 13) + ' 1100H' + (i < 2 ? D[i + 1] - 13 : 1100)).join('') + 'M640 600V960Q640 990 670 990H1100', 4.6);
    for (let y = 610; y < 960; y += 13) g += W.stroke(W.wob(R, 546, y, 559, y + 13, .8), 1.6); for (let x = 690; x < 1090; x += 13) g += W.stroke(W.wob(R, x, 976, x + 13, 989, .8), 1.6);
    const drop = 'M0 -20C5 -8 13 0 13 10a13 13 0 0 1 -26 0C-13 0 -5 -8 0 -20Z', a = 'stroke-width="2.6" style="fill:var(--second);stroke:var(--main)"'; let l = '', r = ''; for (let i = 0; i < 12; i++) { l += '<path class="cro-l" d="' + drop + '" ' + a + '/>'; r += '<circle class="cro-r" r="15" ' + a + '/>'; }
    this.D = W.draw(kit, 'cross', '<h2 class="line">What the liver makes goes straight into the blood.</h2>', '<rect class="cro-t" x="0" y="1293" width="1080" height="156" style="fill:var(--second)" opacity="0"/>' + flow + v + l + b.svg + '<g class="cro-g">' + g + r + '</g>', '<div class="tag chip" style="left:80px;top:1334px;font-size:58px">blood</div><div class="tag cro-n" style="left:690px;top:790px;font-size:58px">the gut</div><div class="tag cro-n" style="left:690px;top:880px;font-size:58px">part of it is lost</div>');
    const w2 = kit.h('<div class="words"><h2 class="line">What we swallow must first cross the gut.</h2></div>'); kit.stage.append(w2); this.w2 = w2.children[0]; b.bind(this.D.root); const q = c => [...this.D.root.querySelectorAll('.' + c)]; Object.assign(this, { f: q('cro-f'), l: q('cro-l'), r: q('cro-r'), t: q('cro-t')[0], g: q('cro-g')[0], n: q('cro-n') });
  },
  render(t, kit) {
    const w = this.D.lines[0]; W.show(w, eo(seg(t, .1, .6))); if (t > 4.4) w.style.opacity = 1 - seg(t, 4.4, 4.75); W.show(this.w2, eo(seg(t, 4.8, 5.3))); this.b.set(.93, kit.start + t);
    this.l.forEach((e, i) => { const c = 2.4, k = (t - .7 - i * .2) / c, n = Math.floor(k), p = k - n; e.style.opacity = k < 0 ? 0 : Math.min(1, p * 6) * (p > .97 ? 0 : 1); e.setAttribute('transform', 'translate(' + (185 + (i * 5 % 12) * 15) + ' ' + (965 + 340 * ei(Math.max(0, (p - .2) / .8))).toFixed(1) + ')'); });
    this.t.setAttribute('opacity', (.24 * eio(seg(t, 1.6, 4))).toFixed(3)); this.f.forEach((e, i) => { e.style.opacity = eo(seg(t, 1.4 + (i * 3 % 8) * .3, 2.1 + (i * 3 % 8) * .3)); e.setAttribute('transform', 'translate(' + (-380 + (t * (46 + i % 3 * 7)) % 380).toFixed(1) + ' 0)'); });
    this.g.style.opacity = eo(seg(t, 4.6, 5.2));
    this.r.forEach((e, i) => { const T = 5.2, k = (t - 5 - i * .42) / T, n = Math.floor(k), p = k - n, inn = i % 2 === 0, d = this.D0[(i / 2) % 3 | 0], s = p * 1010; let x, y, o = Math.min(1, p * 12);
      if (s < 420) { x = 600; y = 590 + s; } else { const u = s - 420; x = 600 + u; y = Math.min(1045, 1010 + u * .6); if (inn && x > d) { const q = Math.min(1, (x - d) / 170); x = d; y = 1045 + 260 * ei(q); if (q > .96) o = 0; } else if (!inn) o = 1 - .75 * seg(x, 820, 1080); }
      e.style.opacity = k < 0 ? 0 : o; e.setAttribute('r', y > 1060 && y < 1130 ? 10 : 15); e.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); });
    W.show(this.n[0], eo(seg(t, 5.4, 5.9))); W.show(this.n[1], eo(seg(t, 8.2, 8.7)));
  },
});
