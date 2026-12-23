window.W ||= {};
// a printed page under a moving camera, with a highlighter. cams: [[time, move, x, y, px per point]…]; marks: [[name, time]…]
W.sheet = (kit, id, page, o) => {
  const P = W.PAGES[page], R = kit.rng(o.seed || 5), U = 4, w = P.w * U, h = P.h * U, L = (a, b, c, d) => W.stroke(W.wob(R, a, b, c, d, 2.4), 5.5), marks = []; let m = '';
  for (const [name, at, op = .33] of o.marks) { let t = at; for (const [x0, y0, x1, y1] of P.m[name]) { const long = (x1 - x0) * U, ht = (y1 - y0) * U, dur = Math.max(.14, long / 1500 * (o.pace || 1)); m += '<rect class="' + id + '-m" x="' + ((x0 - 1) * U + R() * 3).toFixed(1) + '" y="' + (y0 * U - ht * .1).toFixed(1) + '" height="' + (ht * 1.2).toFixed(1) + '" rx="3" width="0" transform="rotate(' + ((R() - .5) * .5).toFixed(2) + ' ' + x0 * U + ' ' + y0 * U + ')" opacity="' + op + '" style="fill:var(--second)"/>'; marks.push([t, dur, long + 2.4 * U]); t += dur + .05; } }
  kit.stage.append(kit.h(W.paper(kit, id)));
  const c = kit.h('<div class="art" style="width:' + w + 'px;height:' + h + 'px"><div style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;background:#fff"></div><img src="' + kit.assets.url(page + '.jpg') + '" style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px"><div style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;background:#E9DFC6;opacity:.2"></div>'
    + '<svg style="width:' + w + 'px;height:' + h + 'px" viewBox="0 0 ' + w + ' ' + h + '">' + m + L(0, 0, w, 0) + L(w, 0, w, h) + L(w, h, 0, h) + L(0, h, 0, 0) + '</svg></div>');
  const top = o.top || 640, veil = kit.h('<div style="position:absolute;left:0;top:0;width:1080px;height:' + (top + 60) + 'px;background:linear-gradient(var(--ground) ' + (100 * top / (top + 60)).toFixed(1) + '%, transparent)"></div>'), words = kit.h('<div class="words">' + o.words + '</div>');
  kit.stage.append(c, veil, words); if (o.src) kit.stage.append(kit.h('<div class="tag chip" style="left:80px;top:1440px;font-size:46px;border:3px solid var(--main);padding:8px 26px 16px">' + o.src + '</div>'));
  const E = [...c.querySelectorAll('.' + id + '-m')], lines = [...words.children], { seg, eio, lerp } = kit;
  return { lines, render(t) {
    let [, , x, y, z] = o.cams[0]; for (const [at, mv, a, b, s] of o.cams.slice(1)) { const p = eio(seg(t, at, at + mv)); x = lerp(x, a, p); y = lerp(y, b, p); z = lerp(z, s, p); }
    z *= 1 + .004 * t; const s = z / U; c.style.transform = 'translate(' + (510 - x * z).toFixed(2) + 'px,' + ((o.mid || 1080) - y * z).toFixed(2) + 'px) scale(' + s.toFixed(5) + ')';
    E.forEach((e, i) => e.setAttribute('width', (marks[i][2] * seg(t, marks[i][0], marks[i][0] + marks[i][1])).toFixed(1)));
  } };
};
// a tall glass, filled to scale: g grams, W.GRAM pixels for each; hi is the top of a range
W.GRAM = 37;
W.glass = (kit, id, x, base, w, tall, seed) => {
  const R = kit.rng(seed); let r = ''; for (let y = base - tall; y < base; y += 11) r += W.stroke(W.ripple(R, x - 20, x + w + 20, y, 2.8, .6), 2, 'accent');
  const rect = (c, op) => '<clipPath id="' + id + c + '"><rect class="' + id + c + 'r" x="' + (x + 3) + '" width="' + (w - 6) + '" y="' + base + '" height="0"/></clipPath><g clip-path="url(#' + id + c + ')" opacity="' + op + '"><rect x="' + x + '" y="' + (base - tall) + '" width="' + w + '" height="' + tall + '" opacity=".22" style="fill:var(--second)"/>' + r + '</g>';
  let ticks = ''; for (let g = 2; g * W.GRAM < tall; g += 2) ticks += W.stroke(W.wob(R, x + w - 24, base - g * W.GRAM, x + w - 3, base - g * W.GRAM, .8), 2);
  const svg = rect('b', .42) + rect('a', 1) + ticks + W.stroke(W.wob(R, x, base - tall, x, base) + W.wob(R, x, base, x + w, base) + W.wob(R, x + w, base, x + w, base - tall) + 'M' + (x - 12) + ' ' + (base - tall) + 'h12M' + (x + w) + ' ' + (base - tall) + 'h12', 4.2);
  return { svg, bind(root) { this.e = ['a', 'b'].map(c => root.querySelector('.' + id + c + 'r')); return this; }, set(lo, hi = lo) { [lo, hi].forEach((g, i) => { const h = g * W.GRAM; this.e[i].setAttribute('y', (base - h).toFixed(1)); this.e[i].setAttribute('height', h.toFixed(1)); }); } };
};
W.draw = (kit, id, words, svg, more = '') => { const root = kit.h('<div class="art"><svg viewBox="0 0 1080 1920">' + svg + '</svg>' + more + '</div>'), w = kit.h('<div class="words">' + words + '</div>'); kit.stage.append(kit.h(W.paper(kit, id)), root, w); return { root, lines: [...w.children] }; };
W.lab = (x, y, w, html, size = 56, more = '') => '<div class="tag" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;text-align:center;white-space:normal;font-size:' + size + 'px;' + more + '">' + html + '</div>';
