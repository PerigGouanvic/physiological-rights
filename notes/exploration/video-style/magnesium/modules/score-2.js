kit.score(function (S, T) {
  S.tempo(80);
  // strings: long held chords, one slow high voice above them that stays on chord notes
  const CH = [[54, 58, 61], [53, 56, 61], [51, 56, 60], [53, 58, 61]], ROOT = [42, 49, 44, 46], TOP = [[70, 73], [68, 65], [68, 72], [70, 65]];
  S.scene(T.report, n => {
    for (let b = 0; b < 18; b++) {
      const at = b * 4, i = b % 4, thin = b >= 10 && b < 13;
      n('pad', at, 4.3, CH[i], thin ? .3 : .38, 'strings'); n('bass', at, 4.2, ROOT[i], .3, 'strings');
      if (b >= 1 && !thin) { n('lead', at, 2.2, TOP[i][0], .42, 'strings'); n('lead', at + 2, 2.2, TOP[i][1], .38, 'strings'); }
      if (thin) n('lead', at, 4.2, TOP[i][0], .3, 'strings');
    }
    n('pad', 72, 4, [56, 61, 65], .4, 'strings'); n('bass', 72, 4, 49, .3, 'strings'); n('lead', 72, 4, 68, .38, 'strings');
  });
});
