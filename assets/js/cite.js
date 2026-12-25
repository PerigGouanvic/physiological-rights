// Source pop-ups: a.cite[data-sid] opens the source record in a dialog.
// Without JavaScript the link simply leads to /sources/<sid>/.
(function () {
  // Delegated, so markers inside glossary sheets (loaded later) open too.
  if (typeof HTMLDialogElement === 'undefined') return;

  var cache = {};
  function load(url) {
    if (!cache[url]) {
      cache[url] = fetch(url, { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, 'text/html');
          var card = doc.querySelector('.source-card');
          if (!card) throw new Error('no card');
          return card;
        });
      cache[url].catch(function () { delete cache[url]; });
    }
    return cache[url];
  }

  var FR = document.documentElement.lang === 'fr';
  var T = FR ? {
    close: 'Fermer', more: 'Autres passages de cette source', loading: 'Chargement de la source…',
    failed: "La source n'a pas pu être chargée.", record: 'Ouvrir sa fiche'
  } : {
    close: 'Close', more: 'Other passages from this source', loading: 'Loading the source…',
    failed: 'The source could not be loaded.', record: 'Open its record'
  };

  // Source records keep the language of the article. On a French page, only the
  // words around the excerpts are translated; anything unknown stays as it is.
  var MOTS = [
    [/Excerpts copied verbatim from: /, 'Extraits copiés mot pour mot. Lu : '],
    [/No excerpt reproduced\./, 'Aucun extrait reproduit.'],
    [/\bStatus: /, 'Statut : '], [/\bChecked (?=\d)/, 'Vérifié le '],
    [/bibliographic record \(PubMed title\); full text not consulted/, 'notice bibliographique (titre dans PubMed) ; texte intégral non consulté'],
    [/abstract \(PubMed\) and passages of the full text/, 'résumé (PubMed) et passages du texte intégral'],
    [/passages read \(Internet Archive scan\); excerpts are OCR, with obvious misreadings corrected/, "passages lus (numérisation de l'Internet Archive) ; extraits tirés de la reconnaissance optique, erreurs évidentes corrigées"],
    [/full text read/, 'texte intégral lu'], [/full text not consulted/i, 'texte intégral non consulté'],
    [/full text/i, 'texte intégral'], [/no abstract/, 'sans résumé'], [/PubMed record/, 'notice PubMed'],
    [/\babstract \(PubMed\)/, 'résumé (PubMed)'], [/web page/i, 'page web'], [/scanned PDF/, 'PDF numérisé'],
    [/PDF supplied by Perig/, 'PDF fourni par Perig'], [/copy supplied by Perig/, 'copie fournie par Perig'],
    [/excerpts are OCR/, 'extraits tirés de la reconnaissance optique'], [/targeted passages? read/, 'passages ciblés lus'],
    [/consulted in part/, 'consulté en partie'], [/selected paragraphs deposited/, 'paragraphes choisis déposés'],
    [/no retraction or correction found/, 'aucune rétractation ni correction trouvée'],
    [/no retraction registry applies/, "aucun registre de rétractations ne s'applique"],
    [/no retraction notice known/, 'aucun avis de rétractation connu'],
    [/web source/, 'source web'], [/official text/, 'texte officiel'], [/historical paper/, 'article ancien'],
    [/not indexed in/, 'non indexé dans'], [/indexed in/, 'indexé dans'], [/CORRECTION, see notes/, 'CORRECTION, voir le commentaire'],
    [/^Commentary$/, 'Commentaire'], [/^Read the source$/, 'Lire la source'], [/^Source record$/, 'Fiche de la source'],
    [/^ and (\d+) more$/, ' et $1 autres'],
    [/^Abstract\b/, 'Résumé'], [/^Title\b/, 'Titre'], [/^Text$/, 'Texte'], [/\bResults\b/i, 'résultats'],
    [/\bConclusions?\b/i, 'conclusion'], [/\bMethods\b/i, 'méthodes'], [/\bBackground\b/i, 'contexte'],
    [/;(?= )/, ' ;']
  ];
  function franciser(c) {
    var note = c.querySelector('.sc-note'), nfr = c.querySelector('template.sc-note-fr');
    if (note && nfr) {
      note.lastChild.textContent = ' ' + nfr.content.textContent.replace(/« /g, '«\u00a0').replace(/ (?=[»;:?!%])/g, '\u00a0');
    }
    c.querySelectorAll('.sc-meta, figcaption, .sc-links a, .sc-note-label, .sc-authors summary').forEach(function (el) {
      var s = el.textContent;
      MOTS.forEach(function (m) { s = s.replace(new RegExp(m[0].source, m[0].flags + 'g'), m[1]); });
      s = s.replace(/ +;/g, '\u00a0;').replace(/ :/g, '\u00a0:');
      el.textContent = el.localName === 'figcaption' ? s.charAt(0).toUpperCase() + s.slice(1) : s;
    });
  }

  var dlg = null, body = null, num = null, opener = null;
  function ensureDialog() {
    if (dlg) return;
    dlg = document.createElement('dialog');
    dlg.className = 'cite-dialog';
    dlg.setAttribute('aria-labelledby', 'cite-dialog-title');
    dlg.innerHTML =
      '<div class="cd-bar"><span class="cd-num" id="cite-dialog-title"></span>' +
      '<button type="button" class="cd-close" aria-label="' + T.close + '">×</button></div>' +
      '<div class="cd-body"></div>';
    document.body.appendChild(dlg);
    body = dlg.querySelector('.cd-body');
    num = dlg.querySelector('.cd-num');
    dlg.querySelector('.cd-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () {
      if (!document.querySelector('dialog[open]')) document.documentElement.classList.remove('cite-open');
      if (opener) opener.focus();
    });
  }

  function render(card, link) {
    var c = card.cloneNode(true);
    var h = c.querySelector('h1');
    if (h) { var p = document.createElement('p'); p.className = h.className; p.innerHTML = h.innerHTML; h.replaceWith(p); }
    if (FR) franciser(c);
    var kick = c.querySelector('.sc-kicker');
    if (kick) kick.remove();
    var keys = (link.getAttribute('data-ex') || '').split(',').map(function (k) { return k.trim(); }).filter(Boolean);
    var exs = Array.prototype.slice.call(c.querySelectorAll('.sc-ex'));
    exs.forEach(function (ex) { ex.removeAttribute('id'); });
    if (keys.length) {
      var rest = exs.filter(function (ex) { return keys.indexOf(ex.getAttribute('data-key')) < 0; });
      if (rest.length) {
        var det = document.createElement('details');
        det.className = 'sc-more';
        det.innerHTML = '<summary>' + T.more + ' (' + rest.length + ')</summary>';
        rest.forEach(function (ex) { det.appendChild(ex); });
        var anchor = c.querySelector('.sc-note') || c.querySelector('.sc-links');
        c.insertBefore(det, anchor);
      }
      var sel = exs.filter(function (ex) { return keys.indexOf(ex.getAttribute('data-key')) >= 0; });
      sel.sort(function (a, b) { return keys.indexOf(a.getAttribute('data-key')) - keys.indexOf(b.getAttribute('data-key')); });
      var first = c.querySelector('.sc-ex, .sc-more, .sc-note, .sc-links');
      sel.forEach(function (ex) { c.insertBefore(ex, first); });
    }
    body.innerHTML = '';
    body.appendChild(c);
    body.scrollTop = 0;
  }

  function open(link) {
    ensureDialog();
    opener = link;
    num.textContent = 'Source ' + link.textContent.trim();
    body.innerHTML = '<p class="cd-loading">' + T.loading + '</p>';
    document.documentElement.classList.add('cite-open');
    if (!dlg.open) dlg.showModal();
    var url = link.href.split('#')[0];
    load(url).then(function (card) { render(card, link); }, function () {
      body.innerHTML = '<p class="cd-loading">' + T.failed + ' <a href="' + url + '">' + T.record + '</a>.</p>';
    });
  }

  function marker(e) {
    return e.target && e.target.closest ? e.target.closest('a.cite[data-sid]') : null;
  }
  document.addEventListener('click', function (e) {
    var a = marker(e);
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    open(a);
  });
  var pre = function (e) {
    var a = marker(e);
    if (a) load(a.href.split('#')[0]).catch(function () {});
  };
  document.addEventListener('pointerover', pre);
  document.addEventListener('focusin', pre);
})();
