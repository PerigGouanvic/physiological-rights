#!/usr/bin/env python3
"""Refait les trois listes françaises de Terra incognita à partir des listes anglaises.

  python3 scripts/annexes_fr.py

Les entrées (auteur, titre, revue, lien) sont copiées telles quelles ; seuls les intertitres,
les marques entre crochets et « n.d. » sont traduits. Le texte de tête, écrit à la main dans la
page française, est gardé. Un intertitre inconnu arrête le script. Après :
python3 scripts/traduction.py valider resources/terra-incognita/<page>
"""

import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import traduction as T

INTERTITRES = {
    "Vitamin C": "Vitamine C", "Vitamin B1": "Vitamine B1", "Vitamin B12 and liver": "Vitamine B12 et foie",
    "Vitamin B6": "Vitamine B6", "Niacin, B2 and the B complex": "Niacine, B2 et complexe B",
    "Vitamin D and rickets": "Vitamine D et rachitisme", "Vitamin A and carotene": "Vitamine A et carotène",
    "Vitamin E": "Vitamine E", "Vitamin K": "Vitamine K", "Magnesium": "Magnésium",
    "Other minerals": "Autres minéraux", "Others and general": "Autres et généralités",
    "A. Grave illness, marked recovery": "A. Maladie grave, rétablissement marqué",
    "Thiamine (B1)": "Thiamine (B1)", "Riboflavin (B2)": "Riboflavine (B2)", "Niacin (B3)": "Niacine (B3)",
    "Pyridoxine (B6)": "Pyridoxine (B6)", "Biotin": "Biotine", "Folate (B9)": "Folate (B9)",
    "Vitamin B12": "Vitamine B12", "Vitamin A": "Vitamine A", "Vitamin D and calcium": "Vitamine D et calcium",
    "Zinc": "Zinc", "Copper": "Cuivre", "Iron": "Fer", "Selenium": "Sélénium", "Potassium": "Potassium",
    "Carnitine": "Carnitine", "Coenzyme Q10": "Coenzyme Q10", "Uridine": "Uridine", "Others": "Autres",
    "B. Stopping, resuming or crossover mentioned: a broad filter":
        "B. Arrêt, reprise ou essai croisé mentionnés : un filtre large",
    "C. A normal blood test mentioned: a broad filter": "C. Un test sanguin normal mentionné : un filtre large",
    "D. Titles without an abstract": "D. Titres sans résumé",
}
MARQUES = {
    "case reports and conclusions read": "cas et conclusions lus",
    "case reports skimmed, conclusions read": "cas survolés, conclusions lues",
    "conclusions read": "conclusions lues", "results read": "résultats lus",
    "normal test": "test normal", "stopped and resumed": "arrêt et reprise",
}


def traduire(ligne):
    m = re.match(r"(#+) (.*?)( \(\d+\))?$", ligne)
    if m:
        return f"{m.group(1)} {INTERTITRES[m.group(2)]}{m.group(3) or ''} {{#{T.identifiant(ligne)}}}"
    ligne = re.sub(r"\*\*\[([^\]]*)\]\*\*", lambda x: f"**[{MARQUES[x.group(1)]}]**", ligne)
    return re.sub(r"^- n\.d\.", "- s.d.", ligne)


for page in ("theses", "case-reports", "orthomolecular-titles"):
    en, fr = T.chemins("resources/terra-incognita/" + page)
    _, corps = T.entete(en.read_text(encoding="utf-8"))
    liste = corps.split("\n---\n", 1)[1]
    texte = fr.read_text(encoding="utf-8")
    fin = texte.index("\n---\n", texte.index("\n# ")) + len("\n---\n")
    fr.write_text(texte[:fin] + "\n".join(traduire(l) for l in liste.split("\n")), encoding="utf-8")
    print(page, liste.count("\n- ") + len(re.findall(r"(?m)^\d+\. ", liste)), "entrées")
