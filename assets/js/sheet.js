// Sheets: glossary entries (a.term -> /glossary/<id>/) and page notes
// (a.sheet-link -> <section class="page-sheet" id="...">) open in the same
// pop-up as the sources. Without JavaScript, a.term leads to the glossary page
// and a.sheet-link jumps to the section, which stays visible at the foot of
// the page.
(function () {
  if (typeof HTMLDialogElement === 'undefined') return;
  document.documentElement.classList.add('js-sheets');

  var cache = {};
  function load(url) {
    if (!cache[url]) {
      cache[url] = fetch(url, { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, 'text/html');
          var card = doc.querySelector('.term-card');
          if (!card) throw new Error('no card');
          return card;
        });
      cache[url].catch(function () { delete cache[url]; });
    }
    return cache[url];
  }

  var FR = document.documentElement.lang === 'fr';
  var T = FR ? {
    close: 'Fermer', glossary: 'Glossaire', loading: 'Chargement…',
    failed: "Cette entrée n'a pas pu être chargée.", open: "L'ouvrir"
  } : {
    close: 'Close', glossary: 'Glossary', loading: 'Loading…',
    failed: 'This entry could not be loaded.', open: 'Open it'
  };

  var dlg = null, body = null, label = null, opener = null;
  function ensureDialog() {
    if (dlg) return;
    dlg = document.createElement('dialog');
    dlg.className = 'cite-dialog sheet-dialog';
    dlg.setAttribute('aria-labelledby', 'sheet-dialog-title');
    dlg.innerHTML =
      '<div class="cd-bar"><span class="cd-num" id="sheet-dialog-title"></span>' +
      '<button type="button" class="cd-close" aria-label="' + T.close + '">×</button></div>' +
      '<div class="cd-body"></div>';
    document.body.appendChild(dlg);
    body = dlg.querySelector('.cd-body');
    label = dlg.querySelector('.cd-num');
    dlg.querySelector('.cd-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () {
      if (!document.querySelector('dialog[open]')) document.documentElement.classList.remove('cite-open');
      if (opener) opener.focus();
    });
  }

  function show(title) {
    ensureDialog();
    label.textContent = title;
    document.documentElement.classList.add('cite-open');
    if (!dlg.open) dlg.showModal();
  }

  function openTerm(link) {
    opener = link;
    var url = link.href.split('#')[0];
    show(T.glossary);
    body.innerHTML = '<p class="cd-loading">' + T.loading + '</p>';
    load(url).then(function (card) {
      var c = card.cloneNode(true);
      var h = c.querySelector('h1');
      if (h) { var p = document.createElement('p'); p.className = h.className; p.innerHTML = h.innerHTML; h.replaceWith(p); }
      var k = c.querySelector('.tc-kicker');
      if (k) { label.textContent = k.textContent; k.remove(); }
      body.innerHTML = '';
      body.appendChild(c);
      body.scrollTop = 0;
    }, function () {
      body.innerHTML = '<p class="cd-loading">' + T.failed + ' <a href="' + url + '">' + T.open + '</a>.</p>';
    });
  }

  function openLocal(link) {
    var sec = document.getElementById(link.getAttribute('data-sheet'));
    if (!sec) return false;
    opener = link;
    show(sec.getAttribute('data-title') || 'Note');
    var c = document.createElement('div');
    c.className = 'term-card sheet-card';
    c.innerHTML = sec.innerHTML;
    var k = c.querySelector('.sheet-kicker');
    if (k) k.remove();
    body.innerHTML = '';
    body.appendChild(c);
    body.scrollTop = 0;
    return true;
  }

  // Concentration values. A page that names one reference entry in its front
  // matter (levels: <glossary id>) gets every value in that entry's units
  // linked to it, so no value can be left out by hand. A page that deals with
  // several markers names several entries (levels: [<id>, <id>]): each value
  // then goes to the marker named nearest before it in the same paragraph, or
  // failing that nearest after it, and is left alone when that marker is not
  // one of them. Headings, links, code, diagrams and anything inside
  // .no-level are left alone.
  (function linkLevels() {
    var data = document.getElementById('levels-data');
    var root = document.querySelector('main.content');
    if (!data || !root) return;
    var cfg;
    try { cfg = JSON.parse(data.textContent); } catch (e) { return; }
    var entries = (cfg && cfg.entries || []).filter(function (e) { return e.units && e.units.length; });
    if (!entries.length) return;
    // The micro sign and the Greek letter mu look the same and are both in use.
    var esc = function (t) { return t.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&').replace(/[µμ]/g, '[µμ]'); };
    // French decimals (35,8 ng/mL) are matched too: a comma followed by one or
    // two digits is a decimal, by three digits a thousands separator.
    var NUM = '\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+,\\d{1,2}(?!\\d)|\\d+(?:[.·]\\d+)?';
    var units = [];
    entries.forEach(function (e) {
      e.unitRe = new RegExp('(?:' + e.units.map(esc).join('|') + ')$', 'i');
      units = units.concat(e.units);
    });
    units.sort(function (a, b) { return b.length - a.length; });
    var re = new RegExp('(^|[^\\w.,·])((?:' + NUM + ')(?:\\s?(?:–|-|±|to|and|à|et)\\s?(?:' + NUM + '))?\\s?(?:' +
      units.map(esc).join('|') + '))(?![A-Za-z])', 'gi');
    // Markers measured in the same units that have no table of their own.
    var OTHER = ['methylmalonic acid', 'glucose', 'cholesterol', 'LDL', 'triglycerides', 'T3', 'T4', 'TSH', 'zinc', 'copper',
      'sodium', 'calcium', 'lithium', 'glutathione', 'Q10', 'selenium', 'retinol', 'vitamin C', 'vitamin A', 'vitamin K', 'haemoglobin',
      'hemoglobin', 'insulin', 'creatinine', 'oestradiol', 'estradiol', 'cortisol', 'DHEA', 'choline', 'PLP', 'thiamine',
      'acide méthylmalonique', 'glycémie', 'cholestérol', 'triglycérides', 'cuivre', 'sélénium', 'rétinol', 'vitamine C', 'vitamine A',
      'vitamine K', 'hémoglobine', 'insuline', 'créatinine', 'œstradiol'];
    var names = [];
    entries.forEach(function (e) { (e.names || []).forEach(function (n) { names.push([n, e]); }); });
    OTHER.forEach(function (n) {
      if (!names.some(function (x) { return x[0].toLowerCase() === n.toLowerCase(); })) names.push([n, null]);
    });
    names.sort(function (a, b) { return b[0].length - a[0].length; });
    var nameRe = new RegExp('(^|[^A-Za-z])(' + names.map(function (x) { return esc(x[0]); }).join('|') + ')(?![A-Za-z0-9])', 'gi');
    function pick(value, block, at) {
      if (!cfg.mixed) return entries[0];
      var text = block.textContent, m, before = [], after = null;
      nameRe.lastIndex = 0;
      while ((m = nameRe.exec(text))) {
        if (m.index < at) before.unshift(m[2]); else { after = m[2]; break; }
      }
      if (!before.length && after) before.push(after);
      // The nearest marker wins. One that has a table in other units is passed
      // over ("homocysteine was 23.7 µmol/L in patients low in B12 against
      // 14.9 µmol/L"); one without a table stops the search.
      for (var i = 0; i < before.length; i++) {
        var hit = names.filter(function (x) { return x[0].toLowerCase() === before[i].toLowerCase(); })[0];
        if (!hit || !hit[1]) return null;
        if (hit[1].unitRe.test(value)) return hit[1];
      }
      return null;
    }
    // Where the text node starts in its paragraph, list item or table row.
    function offset(block, node) {
      var r = document.createRange();
      r.setStart(block, 0); r.setEnd(node, 0);
      return r.toString().length;
    }
    var SKIP = 'a, h1, h2, h3, h4, h5, h6, code, pre, script, style, svg, button, .no-level';
    var nodes = [];
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    while (w.nextNode()) {
      var n = w.currentNode;
      if (/\d/.test(n.nodeValue) && !n.parentElement.closest(SKIP)) nodes.push(n);
    }
    nodes.forEach(function (n) {
      var s = n.nodeValue, last = 0, m, frag = null;
      var block = n.parentElement.closest('tr, li, p, dd, figcaption, blockquote') || n.parentElement;
      var base = cfg.mixed ? offset(block, n) : 0;
      re.lastIndex = 0;
      while ((m = re.exec(s))) {
        var start = m.index + m[1].length;
        var e = pick(m[2], block, base + start);
        if (!e) continue;
        frag = frag || document.createDocumentFragment();
        frag.appendChild(document.createTextNode(s.slice(last, start)));
        var a = document.createElement('a');
        a.className = 'term level';
        a.href = e.url;
        a.setAttribute('data-term', e.id);
        a.setAttribute('aria-haspopup', 'dialog');
        a.title = e.title;
        a.textContent = m[2];
        frag.appendChild(a);
        last = start + m[2].length;
      }
      if (frag) {
        frag.appendChild(document.createTextNode(s.slice(last)));
        n.parentNode.replaceChild(frag, n);
      }
    });
  })();

  // Glossary terms. Every entry lists in its front matter how the term is
  // written (match:). The first occurrence of each term on a page opens the
  // entry; a term already linked by hand is skipped, and so is the page's own
  // entry. Headings, links, code, diagrams and .no-term are left alone. Accented
  // letters count as letters (absorption is not found inside réabsorption).
  (function linkTerms() {
    var root = document.querySelector('main.content');
    if (!root || !window.fetch) return;
    var src = document.querySelector('script[data-glossary]');
    var url = src ? src.getAttribute('data-glossary') : '/assets/glossary.json';
    fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.json() : []; }).then(function (list) {
      var self = root.querySelector('.term-card[data-term]');
      var skipIds = {};
      if (self) skipIds[self.getAttribute('data-term')] = true;
      root.querySelectorAll('a.term[data-term]').forEach(function (a) {
        if (!a.classList.contains('level')) skipIds[a.getAttribute('data-term')] = true;
      });
      var terms = [];
      list.forEach(function (g) {
        if (skipIds[g.id] || !g.match || !g.match.length) return;
        try {
          terms.push({ g: g, re: new RegExp('(^|[^\\p{L}\\p{N}_-])(' + g.match.join('|') + ')(?![\\p{L}\\p{N}_-])', 'iu') });
        } catch (e) { /* bad pattern: skip this entry */ }
      });
      if (!terms.length) return;
      var SKIP = 'a, h1, h2, h3, h4, h5, h6, code, pre, script, style, svg, button, th, .no-term, .sheet-links, .tc-links, .page-genre';
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      while (w.nextNode()) {
        var n = w.currentNode;
        if (n.nodeValue.trim() && !n.parentElement.closest(SKIP)) nodes.push(n);
      }
      for (var i = 0; i < nodes.length && terms.length; i++) {
        var node = nodes[i];
        var guard = 0;
        while (node && terms.length && guard++ < 20) {
          var best = null;
          for (var j = 0; j < terms.length; j++) {
            var m = terms[j].re.exec(node.nodeValue);
            if (m && (!best || m.index + m[1].length < best.at)) best = { j: j, at: m.index + m[1].length, len: m[2].length };
          }
          if (!best) break;
          var t = terms.splice(best.j, 1)[0];
          var rest = node.splitText(best.at);
          var after = rest.splitText(best.len);
          var a = document.createElement('a');
          a.className = 'term auto';
          a.href = t.g.url;
          a.setAttribute('data-term', t.g.id);
          a.setAttribute('aria-haspopup', 'dialog');
          a.title = t.g.title;
          a.textContent = rest.nodeValue;
          rest.parentNode.replaceChild(a, rest);
          node = after;
        }
      }
    }).catch(function () {});
  })();

  document.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1 || !e.target.closest) return;
    var t = e.target.closest('a.term[data-term]');
    if (t) { e.preventDefault(); openTerm(t); return; }
    var s = e.target.closest('a.sheet-link[data-sheet]');
    if (s && openLocal(s)) e.preventDefault();
  });
  var pre = function (e) {
    var t = e.target && e.target.closest ? e.target.closest('a.term[data-term]') : null;
    if (t) load(t.href.split('#')[0]).catch(function () {});
  };
  document.addEventListener('pointerover', pre);
  document.addEventListener('focusin', pre);
})();
