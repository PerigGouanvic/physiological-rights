# Rapport ecarts-1 (vitamin-e, omega-3, iron)

## 1. Appels et fiches

1. vitamin-e : 72 appels au total sur la page. Fiches créées : ods-vitamin-e, lpi-vitamin-e, li-2011, hansen-2015, shen-2018-annatto, nakaso-2016. Retirés : traber-2012 (3 appels, fiche sans texte, conservée), aggarwal-2019 sur la ligne du delta-tocophérol.
2. omega-3 : 71 appels. Créées : fda-fish-advice, corbion-aqua, evonik-veramaris, dsm-lifesomega, guu-2019. santigosa-2021 : deux extraits ajoutés par la spécification (results, discussion). Retiré : nasir-2019.
3. iron : 71 appels. Créées : daubner-2011, erikson-2001, unger-2008, todorich-2009, beard-connor-2003, beard-2008, beard-1990 (le texte traînait dans kb sans fiche), cinemre-2009, weinberg-2009, cassat-2013, becher-2021, park-2001, pigeon-2001, nicolas-2001, nemeth-2004, de-falco-2013. Réutilisée : auerbach-2025. Retirés : beard-2001, cappellini-2020, munoz-2011.
4. Contrôle : /tmp/inv.py ne donne que l'exception connue. Toutes les clés ex existent (seul appel sans ex : szewczyk-2021 dans vitamin-e, antérieur).

## 2. Corrections de fait appliquées

1. vitamin-e, 1938. Avant : « The α-TTP transfer protein recognises only the natural form efficiently; the other seven isomers have reduced or negligible biological activity. » Après : « Serum and tissues maintain only four of the eight, the 2R forms, natural one included; the other four are not usable by the body. » Sources : ODS, LPI.
2. vitamin-e, couche 2. « only one biologically active » devient « only four maintained in the body » ; « where 7 barely play » devient « where 4 barely play ». Mêmes sources.
3. omega-3, algues. La page disait que l'huile d'algue abaisse mercure, PCB et dioxines chez le poisson d'élevage. Santigosa 2021 : mercure et arsenic comparables ; seuls PCB et dioxines baissent (résultats : p = 0,056, « trending » ; la discussion dit « substantially fewer »). Après : « lowers PCBs and dioxins in the farmed fish, while mercury levels did not change ».
4. omega-3 : « mackerel » devient « Atlantic mackerel » (le king mackerel est « Choice to Avoid » pour le mercure, avis FDA et EPA).
5. iron, fenêtre du développement. « infancy, adolescence, and pregnancy » devient « gestation and infancy ». Beard et Connor 2003 : chez l'enfant d'âge préscolaire et plus, les effets paraissent réversibles. Beard 2008 : gestation et début de lactation.
6. iron, hepcidine (experts). « The 2001 identification [...] at UCLA » : le lien avec le fer en 2001 vient de Rennes (Pigeon) et de Paris (Nicolas) ; le mécanisme ferroportine est de 2004, UCLA et coauteurs (Nemeth).
7. iron, chronologie 2001 : « Ganz and Nemeth's group » devient « Ganz's group » (Park 2001, sans Nemeth).

## 3. Énoncés non sourcés

1. omega-3 : « The Omega-3 Index is not part of any standard blood panel » (et « no routine clinical panel »). Aucune source trouvée qui le dise ; dicklin-2024 reste à sa place, sur les laboratoires commerciaux.
2. omega-3 : « primarily in aquaculture animal feed ». Les sources montrent les deux débouchés, aucune ne dit lequel domine.
3. vitamin-e : DeltaGold « the first formulation » sans interférence de l'alpha-tocophérol. Rien trouvé ; c'est probablement une allégation commerciale.
4. iron : « Four decades » d'Auerbach et « in Baltimore » : aucune fiche ne montre l'un ni l'autre (l'affiliation Baltimore figure dans la notice PubMed d'auerbach-2025, doi:10.1001/jama.2025.0452, fiche faite par un autre agent, non modifiée).
5. iron : « adolescents » dans les travaux de Beard (paragraphe dopamine) : pas de source.
6. vitamin-e, wright-2006 : pas un écart, couvert par mcburney-2015 (seuils 12 et 30 µmol/L, ATBC). khanna-2003 « distinct from antioxidation » : couvert par sen-2000 (« antioxidant-independent mechanism », visible mais non surligné).
7. omega-3, ibd-mouse-2014 : la ligne du tableau dit déjà « animal data ». La fiche a un titre vide (non modifiée).

## 4. Appuis partiels et propositions

1. vitamin-e, « For specific neuroprotection: consider pure annatto tocotrienols ». Le rocou ne contient pas d'alpha-tocotriénol, la forme dont la page tire la neuroprotection nanomolaire. Pour le delta, seulement une souris parkinsonienne (nakaso-2016) ; rien d'humain trouvé. Proposition : retirer « For specific neuroprotection » ou dire que l'appui porte sur l'alpha-tocotriénol (huile de palme, essai Gopalan). À décider en priorité, c'est une recommandation.
2. vitamin-e, « the only natural source containing exclusively tocotrienols with no tocopherols ». hansen-2015 dit « without the presence of α-tocopherol ». Proposition : « with no α-tocopherol ».
3. vitamin-e, « Delta-tocopherol, potentially the most potent apoptosis inducer ». li-2011 : plus actif que alpha et gamma tocophérols (xénogreffe, poumon) ; les tocotriénols n'y sont pas. Proposition : « the most potent of the tocopherols ».
4. vitamin-e, DeltaGold « pure » : l'extrait dit 70 % de tocotriénols (90 % delta, 10 % gamma).
5. omega-3, psychiatrie. nasir-2019 jugeait les méta-analyses non concluantes, à l'opposé de « despite the evidence » ; remplacé par la ligne directrice ISNPR (Guu 2019 : 1 à 2 g d'EPA ; l'indice oméga-3 y est laissé à la recherche future). Le même Nasir rapporte que l'APA recommande déjà les oméga-3, ce qui nuance « without EPA supplementation being offered ».
6. iron, « cannot be adequately treated for one without the other ». cinemre-2009 montre un sens (le fer seul répond mal si hypothyroïdie fruste, anémie ferriprive) ; zimmermann montre que la carence en fer gêne l'iode. La généralisation reste une inférence.
7. iron, T4 et T3 : beard-1990 porte sur des femmes anémiques ; les carences sans anémie ne différaient pas des témoins. La phrase dit « Iron deficiency » : proposition « Iron-deficiency anaemia ».
8. iron, « standard care rarely puts a complete iron panel on the workup ». becher-2021 : test du fer chez 27 % des insuffisants cardiaques en Suède. Une seule maladie pour un énoncé général.
9. iron, première section : « From 2001, Ganz and Nemeth [...] established hepcidin as the master regulatory hormone » est laissé tel quel (« From 2001 »), mais les premiers liens avec le fer sont français ; proposition : les nommer là aussi.
