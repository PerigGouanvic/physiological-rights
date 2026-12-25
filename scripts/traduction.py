#!/usr/bin/env python3
"""Garde l'anglais et le français d'accord, paragraphe par paragraphe.

Mode d'emploi et règles : notes/traduction/PROTOCOLE.md

  python3 scripts/traduction.py                      ce qui reste à porter, dans les deux sens
  python3 scripts/traduction.py voir <page>          avant / après, et le bloc en face
  python3 scripts/traduction.py nouveau <page>       prépare la page qui manque, dans une langue ou
                                                     dans l'autre ; si aucune n'existe, la française
  python3 scripts/traduction.py verifier <page>      chiffres, sources, liens, structure
  python3 scripts/traduction.py valider <page> [--motif N "raison"]...
                                                     déclare les deux langues d'accord

<page> : editorials/ethical-limits-of-rcts, ou le chemin de l'un des deux fichiers.
Bibliothèque standard seulement.
"""

import collections
import datetime
import difflib
import hashlib
import json
import pathlib
import re
import signal
import subprocess
import sys
import unicodedata

RACINE = pathlib.Path(__file__).resolve().parent.parent
ETAT = RACINE / "notes" / "traduction" / "etat"
COLLECTIONS = ["rights", "definitions", "critique", "editorials", "did-you-know", "drugs", "glossary", "resources", "currents"]
ESP = " \u00a0\u202f\u2009"


# ── Fichiers ────────────────────────────────────────────────────────────────

def cle(arg):
    """editorials/slug, quel que soit le chemin donné."""
    p = arg.strip().removeprefix(str(RACINE) + "/").removeprefix("./")
    p = p.removesuffix(".md").strip("/")
    if p.startswith("fr/"):
        p = p[3:]
    return p.removeprefix("_")


def chemins(c):
    en = RACINE / ("_" + c + ".md")
    if not en.exists() and (RACINE / (c + ".md")).exists():
        en = RACINE / (c + ".md")
    return en, RACINE / "fr" / (c + ".md")


def fichier_etat(c):
    return ETAT / (c.replace("/", "__") + ".json")


def lire_etat(c):
    f = fichier_etat(c)
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else None


def git(*args):
    r = subprocess.run(["git", "-C", str(RACINE), *args], capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else None


def ancien_texte(blob):
    """Le texte au dernier accord. Un clone superficiel ne l'a pas toujours."""
    t = git("cat-file", "-p", blob)
    if t is None and (git("rev-parse", "--is-shallow-repository") or "").strip() == "true":
        git("fetch", "--quiet", "--unshallow", "origin")
        t = git("cat-file", "-p", blob)
    return t


# ── Découpage en blocs ──────────────────────────────────────────────────────

def entete(texte):
    """Clés de premier niveau de l'en-tête, valeurs brutes, sans dépendre de PyYAML."""
    m = re.match(r"---\n(.*?)\n---\n?", texte, re.S)
    if not m:
        return {}, texte
    cles, courante = {}, None
    for ligne in m.group(1).split("\n"):
        k = re.match(r"([A-Za-z_][\w-]*):\s*(.*)", ligne)
        if k:
            courante = k.group(1)
            cles[courante] = k.group(2)
        elif courante:
            cles[courante] += "\n" + ligne
    return cles, texte[m.end():]


def valeur(brut):
    v = re.sub(r"\s+", " ", brut or "").strip()
    if len(v) > 1 and v[0] == v[-1] and v[0] in "'\"":
        v = v[1:-1].replace("''", "'").replace('\\"', '"')
    return v


def blocs(texte):
    """Bloc 0 : titre et description (et, au glossaire, le résumé et le tableau). Puis un bloc par paragraphe, intertitre,
    puce, ligne de tableau, figure."""
    tete, corps = entete(texte)
    # une page de liste : la boucle anglaise et l'inclusion française sont la même liste
    corps = re.sub(r"(?ms)^\{% for \w+ in (?:site\.[\w-]+|cases|dyk) %\}\n.*?^\{% endfor %\}$"
                   r"|^\{% include liste-fr\.html [^%]*%\}$", "(liste)", corps)
    out = [valeur(tete.get("title")) + "\n" + valeur(tete.get("description"))]
    for k in ("kicker", "short", "groups"):                  # glossaire : ce qui s'affiche depuis l'en-tête
        if k in tete:
            out[0] += "\n" + valeur(tete[k])
    courant, html = [], None

    def clore():
        if courant:
            out.append("\n".join(courant).strip())
            courant.clear()

    for ligne in corps.split("\n"):
        if html:
            courant.append(ligne)
            if re.search(r"</%s>" % html, ligne):
                html = None
                clore()
            continue
        if not ligne.strip():
            clore()
            continue
        b = re.match(r"<(figure|section|div|table|svg|details|blockquote)\b", ligne)
        if b:
            clore()
            courant.append(ligne)
            if re.search(r"</%s>\s*$" % b.group(1), ligne):
                clore()
            else:
                html = b.group(1)
            continue
        if re.match(r"\s*([-*+]|\d+[.)])\s|\||#{1,6}\s", ligne):
            clore()
        courant.append(ligne)
        if re.match(r"#{1,6}\s|\|", ligne):
            clore()
    clore()
    return out


def nature(b):
    b = b.lstrip()
    m = re.match(r"(#{1,6})\s", b)
    if m:
        return "intertitre " + m.group(1)
    for motif, nom in ((r"\|", "tableau"), (r">", "citation"), (r"[-*+]\s", "puce"),
                       (r"\d+[.)]\s", "puce numérotée"), (r"<", "figure"), (r"-{3,}$", "filet")):
        if re.match(motif, b):
            return nom
    return "paragraphe"


def empreinte(b):
    return hashlib.sha256(re.sub(r"[\s\u00a0\u202f]+", " ", b).strip().encode()).hexdigest()[:12]


def identifiant(titre):
    """L'ancre que kramdown donne à un intertitre, ou celle écrite à la main."""
    m = re.search(r"\{#([\w-]+)\}\s*$", titre)
    if m:
        return m.group(1)
    t = re.sub(r"^#+\s*", "", titre)
    t = re.sub(r"\{%.*?%\}|<[^>]+>", "", t)
    t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)
    t = t.replace("*", "").strip().lower()
    t = "".join(x for x in t if x in "- \t_" or unicodedata.category(x)[0] in "LM"
                or unicodedata.category(x) == "Nd")
    return re.sub(r"[ \t]", "-", t)


# ── Comparaison des deux langues ────────────────────────────────────────────

def nombres(b, langue):
    t = re.sub(r"\{%.*?%\}|\{\{.*?\}\}|\{#[^}]*\}", " ", b, flags=re.S)
    t = re.sub(r"\]\([^)]*\)|https?://\S+", " ", t)
    t = re.sub(r"<[^>]+>", " ", t)
    t = re.sub(r"\b\d+(?:st|nd|rd|th)\b", " ", t)          # 20th century, XXe siècle
    t = re.sub(r"^\s*\d+[.)]\s", " ", t)                   # rang d'une liste
    out = []
    milliers = r"(?<![\d.,])\d{1,3}(?:[%s]\d{3})+(?!\d)" % (ESP + ("," if langue == "en" else ""))
    for m in re.finditer(milliers + r"(?:[.,]\d+)?|\d+(?:[.,·]\d+)?", t):
        n = m.group(0)
        n = re.sub("[%s]" % ESP, "", n)
        if langue == "en":
            n = re.sub(r",(?=\d{3}(?!\d))", "", n)
        out.append(n.replace(",", ".").replace("·", "."))
    return collections.Counter(out)


def appels(b, sorte):
    out = []
    for m in re.finditer(r"\{%%-?\s*include %s\.html(.*?)%%\}" % sorte, b, re.S):
        i = re.search(r'\bid="([^"]*)"', m.group(1))
        e = re.search(r'\bex="([^"]*)"', m.group(1))
        out.append((i.group(1) if i else "?") + ("#" + e.group(1) if e else ""))
    return collections.Counter(out)


def liens(b):
    l = re.findall(r"\]\((?:\{\{\s*')?([^)\s']+)", b) + re.findall(r'href="(?:\{\{\s*\')?([^"\']+)', b)
    return collections.Counter(re.sub(r"^/fr/", "/", x) for x in l)


def dif(a, b):
    moins, plus = a - b, b - a
    s = []
    if moins:
        s.append("en anglais seulement : " + ", ".join(moins.elements()))
    if plus:
        s.append("en français seulement : " + ", ".join(plus.elements()))
    return " ; ".join(s)


def comparer(en, fr, original=False):
    """{numéro de bloc: [désaccords]}, et un désaccord de structure s'il y en a un."""
    if len(en) != len(fr) or any(nature(a) != nature(b) for a, b in zip(en[1:], fr[1:])):
        for i, (a, b) in enumerate(zip(en, fr)):
            if i and nature(a) != nature(b):
                return {}, (f"les blocs ne se répondent plus à partir du {i} "
                            f"(anglais : {nature(a)}, français : {nature(b)})")
        return {}, f"{len(en)} blocs en anglais, {len(fr)} en français"
    pb = {}
    for i, (a, b) in enumerate(zip(en, fr)):
        p = []
        for nom, x, y in (("chiffres", nombres(a, "fr" if original else "en"), nombres(b, "fr")),
                          ("sources", appels(a, "cite"), appels(b, "cite")),
                          ("glossaire", appels(a, "term"), appels(b, "term")),
                          ("liens", liens(a), liens(b))):
            if x != y:
                p.append(f"{nom}, {dif(x, y)}")
        if nature(a).startswith("intertitre") and nature(a) != "intertitre #" \
                and identifiant(a) != re.sub(r"-\d+$", "", identifiant(b)) \
                and identifiant(a) != identifiant(b):  # -1, -2 : kramdown, titres répétés
            p.append(f"ancre à écrire en français : {{#{identifiant(a)}}}")
        sans = [re.sub(r"\s*\{#[\w-]+\}\s*$", "", x).strip() for x in (a, b)]
        # une référence de liste (auteur, titre, revue ou année) se garde telle quelle
        ref = re.match(r"- .*(\]\(https?://[^)]*\)\.( \*[^*]+\*)?|\*[^*]+\* \(\d{4}\))$", sans[0])
        # et une ligne des annexes de Terra incognita (scripts/annexes_fr.py) : année, auteur, titre, lien
        ref = ref or re.match(r"(?:- (?:s\.d\.|n\.d\.|\d{4})|\d+\. \d{4}), .*https?://", sans[0])
        if sans[0] == sans[1] and len(re.findall(r"[a-z]{2,}", a)) > 3 \
                and nature(a) != "figure" and not ref and not original:
            p.append("identique dans les deux langues, à traduire")
        if p:
            pb[i] = p
    return pb, None


def changes(avant, maintenant):
    """Blocs nouveaux ou modifiés (numéros actuels), et blocs disparus (anciens numéros)."""
    neufs, partis = {}, []
    for op, a1, a2, b1, b2 in difflib.SequenceMatcher(None, avant, maintenant, autojunk=False).get_opcodes():
        if op == "equal":
            continue
        for k in range(b1, b2):
            neufs[k] = a1 + k - b1 if a1 + k - b1 < a2 else None
        partis += range(a1 + (b2 - b1), a2)
    return neufs, partis


def deplaces(e, d, ici):
    """{numéro actuel: ancien numéro} des blocs changés de place sans être touchés."""
    neufs, partis = d
    anciens = {}
    for a in [*partis, *(v for v in neufs.values() if v is not None)]:
        anciens.setdefault(e[a], a)
    return {k: anciens[empreinte(ici[k])] for k in neufs if empreinte(ici[k]) in anciens}


def charger(c):
    en, fr = chemins(c)
    if not en.exists():
        return None
    ten = en.read_text(encoding="utf-8")
    # texte né en français, imprimé dans la page anglaise à côté de sa traduction : on ne compare que l'original
    original = re.search(r'(?s)<div class="lang-content[^>]*data-lang="fr"[^>]*>\n(.*?)\n</div>', ten)
    if original:
        ten = re.match(r"---\n.*?\n---\n", ten, re.S).group(0) + original.group(1) + "\n"
    tfr = fr.read_text(encoding="utf-8") if fr.exists() else None
    ben, bfr = blocs(ten), blocs(tfr) if tfr is not None else None
    e = lire_etat(c)
    r = {"c": c, "en": en, "fr": fr, "ben": ben, "bfr": bfr, "etat": e, "original": bool(original)}
    if e and bfr is not None:
        r["den"] = changes(e["en"]["blocs"], [empreinte(b) for b in ben])
        r["dfr"] = changes(e["fr"]["blocs"], [empreinte(b) for b in bfr])
        r["mvt_en"] = deplaces(e["en"]["blocs"], r["den"], ben)
        r["mvt_fr"] = deplaces(e["fr"]["blocs"], r["dfr"], bfr)
    return r


# ── Commandes ───────────────────────────────────────────────────────────────

def pluriel(n, mot):
    return f"{n} {mot}" + ("s" if n > 1 else "")


def liste(nums):
    return ", ".join(str(n) for n in sorted(nums))


def cmd_etat():
    pages = sorted(cle(str(p.relative_to(RACINE))) for p in (RACINE / "fr").rglob("*.md")) \
        if (RACINE / "fr").exists() else []
    ecarts, attente = 0, 0
    for c in pages:
        r = charger(c)
        if r is None and not lire_etat(c):
            attente += 1
            print(f"· {c} : écrite en français, pas encore en anglais")
            continue
        if r is None:
            print(f"✗ {c} : la page anglaise n'existe plus (retirée, fondue ou renommée ?)")
            ecarts += 1
            continue
        if not r["etat"]:
            print(f"✗ {c} : jamais validée")
            ecarts += 1
            continue
        (en, pen), (fr, pfr) = r["den"], r["dfr"]
        if not (en or pen or fr or pfr):
            print(f"✓ {c}")
            continue
        ecarts += 1
        print(f"✗ {c}, en accord le {r['etat']['valide']}, a changé depuis :")
        for nom, neufs, partis, mvt in (("anglais", en, pen, r["mvt_en"]), ("français", fr, pfr, r["mvt_fr"])):
            if not neufs and not partis:
                continue
            dits = [f"{mot} : {liste(l)}" for mot, l in (
                ("changés ou ajoutés", [k for k in neufs if k not in mvt]),
                ("déplacés", mvt),
                ("retirés (anciens numéros)", [a for a in partis if a not in mvt.values()])) if l]
            print(f"    {nom}, blocs " + " ; ".join(dits))
        sens = "les deux ont bougé : comparer" if (en or pen) and (fr or pfr) else \
            "à porter en français" if en or pen else "à porter en anglais"
        print(f"    → {sens} (python3 scripts/traduction.py voir {c})")
    faites = len(pages) - attente
    en = [p for d in COLLECTIONS + ["legal"] for p in (RACINE / ("_" + d)).glob("*.md")]
    for c in sorted(set(cle(str(p.relative_to(RACINE))) for p in en) - set(pages)):
        if not re.search(r"(?m)^(published: false|redirect_to:)", chemins(c)[0].read_text(encoding="utf-8")):
            print(f"· {c} : écrite en anglais, pas encore en français")
    print(f"\n{pluriel(faites, 'page')} dans les deux langues, {ecarts} à remettre d'accord."
          + (f" {attente} en français seulement." if attente else ""))
    return 1 if ecarts else 0


def mot_a_mot(avant, apres):
    """Le changement seul, avec huit mots de contexte : [-ôté-] {+ajouté+}."""
    a, b = avant.split(), apres.split()
    out = []
    for op, a1, a2, b1, b2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "equal":
            m = a[a1:a2]
            out += m if len(m) <= 18 else (m[:8] if out else []) + ["[…]"] + (m[-8:] if a2 < len(a) or b2 < len(b) else [])
            continue
        if a2 > a1:
            out.append("[-" + " ".join(a[a1:a2]) + "-]")
        if b2 > b1:
            out.append("{+" + " ".join(b[b1:b2]) + "+}")
    return " ".join(out)


def montrer(etiquette, texte):
    print(f"  {etiquette} :")
    for l in texte.split("\n"):
        print("    " + l)


def cmd_voir(c):
    r = charger(c)
    if not r or r["bfr"] is None:
        sys.exit(f"{c} : il manque l'une des deux pages.")
    if not r["etat"]:
        sys.exit(f"{c} : jamais validée, donc rien à comparer. Lancer « verifier ».")
    rien = True
    for langue, d, ici, face, autre in (("en", "den", r["ben"], r["bfr"], "français"),
                                        ("fr", "dfr", r["bfr"], r["ben"], "anglais")):
        neufs, partis = r[d]
        mvt = r["mvt_" + langue]
        if not neufs and not partis:
            continue
        rien = False
        vieux = ancien_texte(r["etat"][langue]["blob"])
        vieux = blocs(vieux) if vieux else None
        nom = {"en": "ANGLAIS", "fr": "FRANÇAIS"}[langue]
        for k in sorted(neufs):
            a = neufs[k]
            if k in mvt:
                print(f"\n── {nom}, bloc {k} ({nature(ici[k])}) : déplacé, c'était le {mvt[k]}. "
                      f"Déplacer de même en {autre}, sans retraduire.")
                print("    " + ici[k][:90].replace("\n", " ") + ("…" if len(ici[k]) > 90 else ""))
                continue
            print(f"\n── {nom}, bloc {k} ({nature(ici[k]) if k else 'titre et description'})"
                  + (" : ajouté" if a is None else ""))
            if a is not None and vieux and a < len(vieux):
                montrer("changement", mot_a_mot(vieux[a], ici[k]))
            montrer("maintenant", ici[k])
            j = k if any(r["den"]) and any(r["dfr"]) else a   # l'autre page est restée à l'ancienne numérotation
            if j is not None and j < len(face):
                montrer(f"en face, en {autre}", face[j])
        for a in partis:
            if a in mvt.values():
                continue
            print(f"\n── {nom}, ancien bloc {a} : retiré")
            if vieux and a < len(vieux):
                montrer("avant", vieux[a])
    if rien:
        print(f"{c} : rien n'a changé depuis le {r['etat']['valide']}.")
    return 0


def a_expliquer(r):
    pb, structure = comparer(r["ben"], r["bfr"], r["original"])
    r["durables"] = set(pb)            # un écart de contenu se garde ; un simple décalage, non
    if structure:
        return pb, structure
    if r["etat"]:
        en, fr = set(r["den"][0]), set(r["dfr"][0])
        for k in en - fr:
            pb.setdefault(k, []).append("changé en anglais, pas en français")
        for k in fr - en:
            pb.setdefault(k, []).append("changé en français, pas en anglais")
        gardes = {m["bloc_en"] + m["bloc_fr"] for m in r["etat"].get("motifs", [])}
        for k in list(pb):
            if empreinte(r["ben"][k]) + empreinte(r["bfr"][k]) in gardes:
                del pb[k]
    return pb, None


def cmd_verifier(c, motifs=None, silencieux=False):
    r = charger(c)
    if not r or r["bfr"] is None:
        sys.exit(f"{c} : il manque l'une des deux pages.")
    pb, structure = a_expliquer(r)
    if structure:
        print(f"✗ {c} : {structure}")
        return 1, r
    reste = {k: v for k, v in pb.items() if k not in (motifs or {})}
    for k in sorted(reste):
        for p in reste[k]:
            print(f"  bloc {k} : {p}")
    if reste:
        print(f"✗ {c} : {pluriel(len(reste), 'bloc')} à corriger, ou à justifier avec --motif")
    elif not silencieux:
        print(f"✓ {c} : {len(r['ben'])} blocs, mêmes chiffres, mêmes sources, mêmes liens")
    r["pb"] = pb
    return (1 if reste else 0), r


def cmd_valider(c, motifs):
    code, r = cmd_verifier(c, motifs, silencieux=True)
    if code:
        return code
    garde = []
    vivants = {(empreinte(a), empreinte(b)) for a, b in zip(r["ben"], r["bfr"])}
    for m in (r["etat"] or {}).get("motifs", []):
        if (m["bloc_en"], m["bloc_fr"]) in vivants:
            garde.append(m)
    for k, raison in motifs.items():
        if k not in r["pb"]:
            sys.exit(f"bloc {k} : aucun désaccord à justifier.")
        if k not in r["durables"]:
            continue
        garde.append({"bloc_en": empreinte(r["ben"][k]), "bloc_fr": empreinte(r["bfr"][k]),
                      "ecart": r["pb"][k], "raison": raison})
    etat = {"valide": datetime.date.today().isoformat()}
    for l, b in (("en", r["ben"]), ("fr", r["bfr"])):
        etat[l] = {"fichier": str(r[l].relative_to(RACINE)),
                   "blob": git("hash-object", "-w", str(r[l])).strip(),
                   "blocs": [empreinte(x) for x in b]}
    etat["motifs"] = garde
    ETAT.mkdir(parents=True, exist_ok=True)
    fichier_etat(c).write_text(json.dumps(etat, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"✓ {c} : en accord, {len(r['ben'])} blocs" + (f", {pluriel(len(garde), 'écart')} justifié(s)" if garde else ""))
    return 0


def titres():
    f = ETAT.parent / "titres.txt"
    lignes = f.read_text(encoding="utf-8").split("\n") if f.exists() else []
    return dict(tuple(x.strip() for x in l.split(" | ", 1)) for l in lignes if " | " in l and l[0] != "#")


def guillemets(texte):
    return '"' + texte.replace('"', '\\"') + '"'


def nouveau_en_anglais(c, en, fr, url):
    """La page est née en français : préparer l'anglais, et le lien entre les deux."""
    texte = fr.read_text(encoding="utf-8")
    tete, corps = entete(texte)
    if "en_url" not in tete:
        fr.write_text(texte.replace("---\n", f"---\nen_url: {url}\n", 1), encoding="utf-8")
    lignes = ["---", "published: false"]
    for k, v in tete.items():
        if k not in ("lang", "permalink", "en_url", "published"):
            lignes.append(f"{k}:" + (v if not v or v[0] == "\n" else " " + v))
    corps = re.sub(r"(?m)^(#{1,6}\s.*?)\s*\{#[\w-]+\}\s*$", r"\1", corps)
    en.write_text("\n".join([*lignes, "---"]) + "\n" + corps, encoding="utf-8")
    print(f"{en.relative_to(RACINE)} : créée, non publiée, encore en français. Traduire sur place, puis "
          "« verifier » donne les ancres à écrire dans la page française.")
    return 0


def cmd_nouveau(c):
    en, fr = chemins(c)
    url = "/" + re.sub(r"(^|/)index$", r"\1", c).strip("/") + "/"
    url = "/" if url == "//" else url
    if en.exists() and fr.exists():
        sys.exit(f"{c} : existe déjà dans les deux langues.")
    if fr.exists():
        return nouveau_en_anglais(c, en, fr, url)
    if not en.exists():
        if c.split("/")[0] not in COLLECTIONS or c.count("/") != 1:
            sys.exit(f"{c} : attendu <collection>/<adresse-en-anglais>, avec {', '.join(COLLECTIONS)}.")
        fr.parent.mkdir(parents=True, exist_ok=True)
        fr.write_text(f"---\nlang: fr\npermalink: /fr{url}\npublished: false\nlayout: default\n"
                      "title: À écrire\ndescription: À écrire\n---\n\n# À écrire\n", encoding="utf-8")
        print(f"{fr.relative_to(RACINE)} : page française vide, non publiée. "
              f"Quand elle tient debout, relancer « nouveau {c} » pour l'anglais.")
        return 0
    tete, corps = entete(en.read_text(encoding="utf-8"))
    lignes = ["---", "lang: fr", f"permalink: /fr{url}", f"en_url: {url}", "published: false"]
    if c.startswith("glossary/") and not c.endswith("/index"):
        lignes += ["layout: term", "slug: " + c.split("/")[1]]   # hors collection, Jekyll ne les devine pas
    noms = titres()
    for k, v in tete.items():
        if k == "title" and c in noms:
            v = guillemets(noms[c])
        if k == "related":
            v = re.sub(r"(?m)^- title: .*\n(\s+url: /(\S+?)/)\s*$",
                       lambda m: f"- title: {guillemets(noms[m.group(2)])}\n{m.group(1)}"
                       if m.group(2) in noms else m.group(0), v)
        if k not in ("lang", "permalink", "en_url", "published"):
            lignes.append(f"{k}:" + (v if not v or v[0] == "\n" else " " + v))
    lignes.append("---")
    out, html = [], False
    for l in corps.split("\n"):
        if re.match(r"#{2,6}\s", l) and not re.search(r"\{#[\w-]+\}\s*$", l):
            l = l.rstrip() + " {#" + identifiant(l) + "}"
        out.append(l)
    fr.parent.mkdir(parents=True, exist_ok=True)
    fr.write_text("\n".join(lignes) + "\n" + "\n".join(out), encoding="utf-8")
    print(f"{fr.relative_to(RACINE)} : créée, non publiée. Traduire sur place, sans fondre ni couper les blocs.")
    return 0


def main(argv):
    if not argv or argv[0] == "etat":
        return cmd_etat()
    if argv[0] not in ("voir", "nouveau", "verifier", "valider") or len(argv) < 2:
        print(__doc__)
        return 2
    c, motifs, i = cle(argv[1]), {}, 2
    while i < len(argv):
        if argv[i] != "--motif" or argv[0] != "valider" or i + 2 >= len(argv) or not argv[i + 1].isdigit():
            print(__doc__)
            return 2
        motifs[int(argv[i + 1])] = argv[i + 2]
        i += 3
    if argv[0] == "voir":
        return cmd_voir(c)
    if argv[0] == "nouveau":
        return cmd_nouveau(c)
    if argv[0] == "verifier":
        return cmd_verifier(c)[0]
    return cmd_valider(c, motifs)


if __name__ == "__main__":
    if hasattr(signal, "SIGPIPE"):
        signal.signal(signal.SIGPIPE, signal.SIG_DFL)
    sys.exit(main(sys.argv[1:]))
