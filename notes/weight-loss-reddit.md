# Pertes de poids importantes sous nutriments : ce que dit Reddit, ce que dit la littérature, et l'écart entre les deux

*Note de travail du 28 décembre 2026. Rien ici n'est une page du site. Paragraphes numérotés pour que Perig réponde par numéro. Ouverte à sa demande : « on a quoi dans la KB Reddit sur des pertes de poids importantes avec des suppléments ou autres interventions nutritionnelles », puis, au fil de la séance : faire des regroupements mécanistiques plutôt que de rester à l'orthodoxie de l'appétit et du mouvement ; relever les effets psychologiques en même temps ; documenter la sensation de froid ou de chaud et l'envie de bouger ; évaluer la plausibilité d'une carence chez les personnes obèses ; et, consigne qui donne sa structure à toute la note, **étudier le décalage entre le discours officiel sur les nutriments et ce qu'on voit sur Reddit, parce que ce décalage désigne les zones grises de la recherche**.*

---

## 0. Statut de lecture

**0a. Lu en entier.** Aucun texte intégral d'article scientifique n'a été lu dans cette séance. C'est la limite principale de cette note et il faut la garder en tête à chaque chiffre cité.

**0b. Lu au résumé, intégralement, directement sur PubMed.** Zemel 2000 (FASEB J), Shi 2002 (FASEB J), Zemel 2003 (J Nutr), Morris 2005 (Obes Res), Zemel 2001 (J Am Coll Nutr), Kong 2006, Nimitphong 2012, Ricciardi 2015, Mutt 2014, Larsson 2016, Drincic 2012, Best 2021, Dhaliwal 2014, Zittermann 2014, Lukaszuk 2017, Abdollahi 2020, Khorsandi 2019, Gu 2019, Baltaci 2012, Williamson 2002, Redhai 2020, Huang 2017, Safai-Kutti 1990, Violet 2020, Traber 2017, Traber 2014, Hamułka 2019, Knapen 2018, Ding 2018, Ma 2022, Noy 2016, Kraus 2014, Elshorbagy 2016, Elshorbagy 2012 (J Nutr Biochem), Teng 2012, Riederer 2009, Sun 2019, Adaikalakoteswari 2017, Boachie 2021, Ogunkolade 2022, Gunanti 2014, Liu 2026 (Cell Metab), Marrs 2021, Ames 2018, Heaney 2012 (Nutr Rev).

**0c. Vu en titre seulement.** Tout le reste de ce qui est nommé ici : les essais calcium/produits laitiers et perte de poids, VITAL, les méta-analyses vitamine D et poids, la randomisation mendélienne 23393431, la revue Cell Metab 2025 sur le propionate et l'acide méthylmalonique (PMID 39908986), Dix 2018, Heaney 2015 et 2012 (NEJM), Grant 2018. **Aucun chiffre de ces travaux n'est cité dans cette note**, et là où ils sont nommés c'est pour dire ce qu'il reste à lire.

**0d. Corpus Reddit.** Lu par extraits produits par scripts : une fenêtre de texte autour du passage retenu, le plus souvent 600 à 1800 caractères, pas le fil entier ni les réponses. Les récits longs cités en 4 et 5 ont été lus sur plusieurs messages du même auteur, regroupés par pseudonyme haché.

**0e. Non lu, et il manque.** Le blog et le livre du médecin de r/VitaminD (voir 13d) : les sites répondent mais ne servent que du JavaScript, et archive.org était hors service. Sa thèse n'est donc connue ici **que par ses messages Reddit**.

**0f. KB vectorielle hors ligne.** Non interrogée, conformément à la consigne.

---

## 1. La question, reformulée

**1a.** La question de départ était descriptive : qu'y a-t-il dans le corpus. Elle est devenue autre chose en cours de route, et c'est la bonne question : **là où les gens décrivent massivement un phénomène que la littérature ne mesure pas, il y a une expérience à réclamer.** Le décalage n'est pas une curiosité sociologique, c'est un instrument de repérage.

**1b.** Le résultat le plus frappant du corpus est la **vitamine D**, de loin. La **B12** ensuite. Le zinc, auquel une première version de cette note donnait trop de place, est le nutriment le plus orexigène du lot et doit être lu comme tel : il appartient au relevé, pas à sa tête.

---

## 2. Méthode et chiffres bruts

**2a.** Corpus : dépôt privé `physiological-rights-reddit`, clone creux de 21 subs (posts et commentaires, `.jsonl.zst`), environ 3 Go. Recherche par le sens (`scripts/sens.py`) et par expressions régulières, avec `multiprocessing`.

**2b.** Premier balayage large (perte de 30 à 300 livres à moins de 220 caractères d'un nutriment et d'un mot de causalité) : 451 messages sur 13 subs, puis 431 de plus sur 7 autres. **L'essentiel est du bruit** : perte due à la maladie, objectif de poids, agonistes du GLP-1, chirurgie.

**2c.** Regroupements mécanistiques (et non appétit/mouvement) : méthylation 1213 messages, « manger plus et maigrir » 242, thiamine/mitochondrie 41, iode/thyroïde 27 ; après filtre première personne et exclusion GLP-1, chirurgie et perte involontaire : 948, 179, 33, 23.

**2d.** Relevés ciblés de cette séance. Vitamine D : 304 messages, **258 auteurs distincts**, dont 55 avec attribution causale explicite ; en ne gardant que les pertes survenues **après** le début de la supplémentation, 51 messages, 37 auteurs. B12 : 256 messages, 201 auteurs ; après le même filtre, 81 messages, 73 auteurs, dont 14 parlant d'appétit. Zinc et appétit : 190 messages après filtre de proximité et de première personne. Froid/chaleur et envie de bouger : 741 messages (420 thermiques, 321 moteurs). Effets psychologiques concomitants d'un changement de poids : 567 messages.

**2e. Ces décomptes sont des décomptes de scripts, non relus un par un.** Ils donnent un ordre de grandeur et la densité relative des motifs, rien de plus. Un même auteur peut apparaître plusieurs fois malgré le regroupement par pseudonyme, et le filtre de causalité est grossier.

---

## 3. Le décalage, comme principe de lecture

**3a.** Formulation générale, et c'est le résultat le plus solide de la séance : **chaque fois qu'un marqueur fonctionnel a été substitué au dosage circulant, le signal est apparu.** Catabolites urinaires α-CEHC pour la vitamine E (7c), ostéocalcine carboxylée pour la vitamine K (7f), PTH pour la vitamine D (4h), acide méthylmalonique et homocystéine pour la B12. Le dosage sérique standard ne mesure pas le besoin ; les essais qui s'en servent pour sélectionner les participants et pour conclure ne peuvent rien trouver, par construction.

**3b.** Heaney l'a écrit en termes généraux dans « The nutrient problem » (Nutr Rev 2012, doi:10.1111/j.1753-4887.2011.00469.x, **résumé**) : les recommandations d'apport sont fixées **empiriquement et non physiologiquement**, elles n'ont pas de référent normal a priori, et **les essais randomisés ne fournissent pas ce référent et ne distinguent pas l'état pleinement normal des états suboptimaux**. C'est, mot pour mot, la thèse du site transposée à l'instrumentation.

**3c.** Garde-fou. Le décalage ne prouve rien par lui-même. Un témoignage Reddit reste un témoignage ; beaucoup des récits ci-dessous sont confondus par un changement de régime simultané, par la régression vers la moyenne, par la sélection (on poste quand ça marche). Ce que le décalage établit, c'est **quelle mesure manque**, pas quelle conclusion tirer.

---

## 4. Vitamine D : le résultat le plus étonnant

**4a. Ce que les gens décrivent.** Une perte qui démarre à la recharge depuis un taux bas, sans changement de régime, souvent sans que la personne l'ait cherché, puis qui **s'arrête**. Taux de départ cités dans les récits retenus : 9, 13, 13, 14, 15, 20, 21 ng/ml.

**4b.** Exemples, avec ce qui est vérifiable dans le message. Taux 9 ng/ml, 50 000 UI/semaine pendant trois mois et demi, taux remonté à 23, **14 livres perdues sans changer de régime ni d'exercice** (`lp29tr`). Taux 14 → 97 ng/ml sous 10 000 UI + K2, **15 livres en 5 mois « without trying »** (`jm006m3`). Taux 13, 50 000 UI/semaine, **9 livres en 5 semaines** (`m9i22cm`). 4000 UI/j, taux à 129, **9 livres sans essayer** (`g9te4jx`). Taux critiquement bas, 15 000 UI/semaine : brouillard et fatigue levés en quelques semaines, « so much motivation », **20 livres** ensuite (`ebycost`).

**4c. Le plafond, qui est le fait mécaniste le plus important.** `1jnshsq` : « I lost my appetite and dropped 20 pounds in about 2 months. After that my appetite has came back and now I'm eating just like I was before and the weight loss completely stopped. » `mgk8cdx` : 18 livres en deux mois puis stagnation. Un coupe-faim ne se comporte pas ainsi. Une correction de carence, si.

**4d. Deux expériences naturelles d'arrêt-reprise.** `1j4jtza` : 10 livres à la première recharge ; arrêt de plusieurs mois, les symptômes reviennent mais **le poids ne revient pas** ; reprise, 10 livres de plus. `1ita58w` (137 points) : D3+K2, 30 livres en 5 mois, le médecin fait arrêter au motif que le taux est trop haut, trois semaines plus tard la personne décrit un retour à son état antérieur.

**4e. Le discours officiel.** Les méta-analyses de supplémentation en vitamine D et poids, et VITAL, sont négatives. **Je ne les ai pas lues** (0c) ; je m'interdis donc d'en citer un chiffre. Ce qui suit porte sur leur construction, pas sur leurs résultats.

**4f. L'explication du décalage, en une ligne de raisonnement.** Il y a deux molécules. La **25(OH)D** est la réserve : demi-vie de deux à trois semaines, c'est elle qu'on dose. La **1,25(OH)₂D**, le calcitriol, est l'hormone active : demi-vie de quelques heures, et **son niveau n'est pas commandé par l'approvisionnement mais par la parathormone**. Quand le calcium baisse — par manque de calcium alimentaire, ou parce que la 25(OH)D est trop basse pour en faire absorber assez — la PTH monte et active la CYP27B1 rénale, qui fabrique du calcitriol.

**4g.** D'où le fait contre-intuitif qui organise tout : **une personne carencée en 25(OH)D a souvent un calcitriol normal ou élevé**, parce que la PTH compense. Carence d'approvisionnement et excès de signal hormonal coexistent.

**4h.** Or dans l'adipocyte, l'hormone active est un signal de **stockage**. Zemel 2000 (FASEB J) : la 1,25(OH)₂D, EC₅₀ ≈ 50 pM, augmente le calcium intracellulaire de l'adipocyte humain et **inhibe la lipolyse** de façon soutenue ; en supprimant le calcitriol par le calcium alimentaire il obtient chez l'obèse **4,9 kg de masse grasse en moins sur un an** (P < 0,01), et chez la souris agouti une baisse de 26 à 39 % de la masse grasse, **à apport calorique identique**, avec −51 % de fatty acid synthase et une lipolyse multipliée par 3,4 à 5,2. Shi 2002 (FASEB J, doi:10.1096/fj.02-0255fje) : 1 nM de 1,25(OH)₂D **inhibe UCP2 de 50 %** dans l'adipocyte humain et **bloque complètement** son induction de 2 à 3 fois par l'isoprotérénol ou les acides gras, par le VDR nucléaire et non membranaire. Morris 2005 (Obes Res) : la 1,25(OH)₂D double l'expression de la 11β-HSD1 et **multiplie par 2 à 6 la production locale de cortisol**. Ricciardi 2015 (Eur J Nutr) : elle supprime, dose-dépendamment, la différenciation du **brun** et la consommation d'oxygène mitochondriale, y compris stimulée.

**4i. Donc ce que fait une recharge en D3.** Elle **supprime la PTH**, ce qui **fait baisser le calcitriol**. La forme de réserve monte, la forme active baisse. « Donner plus de vitamine D » et « réduire la signalisation vitamine D dans la graisse » sont le même geste. Le supplément ne pousse pas l'adipocyte : il retire un frein.

**4j. Et cela prédit la forme des récits.** L'effet n'existe qu'en partant d'un taux bas, et il **s'arrête une fois la PTH supprimée** — ce qui survient, d'après les valeurs couramment citées, autour de 30 à 40 ng/ml. C'est 4c. Et l'arrêt-reprise de 4d refait descendre puis remonter la PTH.

**4k. Pourquoi les essais ne peuvent pas le voir.** Ils randomisent **une dose** sur des populations majoritairement replètes, sans ajuster au poids, et mesurent le poids plutôt que l'appétit, sans rapporter PTH ni calcitriol. Les récits, eux, partent tous de moins de 21 ng/ml et s'épuisent à la réplétion. Un essai qui enrôle des gens replets ne teste pas l'hypothèse.

**4l. La dose ordinaire ne peut pas briser la boucle.** Dhaliwal 2014 (Endocr Pract) : chez l'IMC ≥ 35, la pente de réponse est de 0,398 nmol/L par µg/jour contre 0,66 chez le sujet sain, soit **40 % de besoin en plus**. Zittermann 2014 (Eur J Nutr), 144 cohortes : la dose **par kilo de poids** explique 34,5 % de la variance, relation **logarithmique**. Lukaszuk 2017 : 5000 UI/j pendant 8 semaines pour passer de 24,0 à 43,6 ng/ml chez des femmes en surpoids. Un apport de référence de 400 à 800 UI ne déplace rien chez une personne de 120 kg.

**4m. Trois objections que je ne peux pas écarter.** (i) La PTH est elle-même **directement lipolytique** sur l'adipocyte, voie PKA et phosphorylation de la lipase hormono-sensible en S563 et S660 (Larsson 2016, doi:10.1016/j.cellsig.2015.12.012, **résumé**). PTH et calcitriol tirent donc en sens contraire sur la même cellule et la résultante n'a jamais été mesurée chez l'humain obèse. (ii) Les données humaines de Zemel reposent largement sur des essais de **calcium laitier**, et la littérature de réplication est, à ma connaissance, bien moins favorable — **je n'en ai lu que les titres**, c'est à faire avant toute page. (iii) La randomisation mendélienne conclut que l'adiposité cause la 25(OH)D basse et non l'inverse ; elle teste une 25(OH)D fixée génétiquement sur la vie entière, pas l'effet de recharger une personne carencée, mais elle impose de dire que la boucle « D basse → plus de gras » n'est pas démontrée chez l'humain.

**4n. Divergence d'espèce, qui penche du côté humain.** Chez la souris 3T3-L1, la 1,25(OH)₂D **inhibe** l'adipogenèse (Kong 2006). Chez le préadipocyte **humain** sous-cutané, elle la **favorise** : +50 à 150 % de triglycérides accumulés (Nimitphong 2012, doi:10.1371/journal.pone.0052171), et les adipocytes humains expriment CYP27B1, donc fabriquent leur propre calcitriol. Les revues citent surtout la souris.

**4o. Génétique, concordante.** Souris VDR⁻/⁻ et CYP27B1⁻/⁻ **résistantes à l'obésité induite par l'alimentation** ; surexpression du VDR humain dans le tissu adipeux → **masse grasse augmentée** (revue Mutt 2014, doi:10.3389/fphys.2014.00228). Plus de signalisation vitamine D dans la graisse, plus de graisse.

---

## 5. B12 : frappant, à condition d'éviter un piège

**5a. Le piège, et j'ai failli y tomber.** Dans le corpus, **la majorité des pertes de poids associées à la B12 sont causées par la carence elle-même** — maladie digestive, appétit nul, cœliaquie, gastrite. Les confondre avec l'effet du traitement ruinerait le dossier. Tout ce qui suit ne retient que les pertes survenues **après** le début du traitement.

**5b. Le cas le plus propre.** `whzijc` : IMC 35, B12 autour de 200 pmol/L à chaque bilan depuis l'âge de 14 ans, jamais traitée, descendue à 168 ; une injection de 1 mg puis 1000 µg/j en sublingual ; en trois semaines **4 kg sans régime ni comptage**, et surtout la description du mécanisme ressenti : « it's like I'm not that hungry anymore. I also have much less cravings for sweets. **I still eat them, but just a couple instead of the whole pack.** » Plus beaucoup moins de café. Le titre de son propre message est « Can B12 deficiency create hunger/cravings/weight gain ».

**5c. Le récit le plus long**, un même auteur suivi de juillet 2023 à mars 2025 (`14slj3k`, `lr33e23`, `lr3933x`, `lr3x8v9`, `lr9o3av`, `mk79ulx`, `ma3j2rj`, `lfyx3xf`, `lr8k5xj`) : B12 sous 50, médecin refusant de poursuivre après les doses de charge et proposant **anxiolytiques et chirurgie de l'obésité** ; auto-injections tous les deux jours ; « **I literally couldn't lose 5lb before treatment** » ; environ 14 livres perdues le premier mois sans s'en apercevoir, fringales éteintes ; puis un déficit volontaire devenu facile ; 75 puis 85 livres au total, et « significantly reduced anxiety ».

**5d. L'inversion de CICO, en un message.** `112ftx0` (r/MTHFR) : jeûne intermittent, comptage des calories et quatre séances par semaine **sans que la balance bouge** ; puis hydroxo-B12 et acide folinique, en **arrêtant** le jeûne et le comptage et en s'entraînant moins — et la perte démarre. « I literally ate girl scout cookies this morning for breakfast. »

**5e. SAMe, même regroupement** (B12 et SAMe vont ensemble, consigne de Perig) : `1ds3ipx`, `1drr8nd`, `lbri0g9`, un seul auteur, 50 livres « almost effortlessly » à 1200 mg, avec une chute franche de l'anxiété, chez un hétérozygote MTHFR C677T au glutathion bas.

**5f. Mécanisme, au résumé.** Adipocyte humain : la B12 basse provoque hypométhylation, accumulation de lipides, hausse des gènes d'adipogenèse et de lipogenèse, et des miR circulants ciblant **PPARγ** ; association indépendante entre B12 et IMC (β −0,264 ; IC −0,469 à −0,058 ; P = 0,013) médiée par quatre de ces miR (Adaikalakoteswari 2017, doi:10.1210/jc.2017-01155). Hépatocyte : la B12 basse augmente la synthèse des acides gras et **diminue leur oxydation et la respiration mitochondriale** (Boachie 2021, doi:10.33594/000000368). Population : sur 9075 adultes NHANES, odds ratio d'obésité de **0,71 (0,60–0,84)** au quartile supérieur de B12 sérique, P de tendance < 0,001 (Sun 2019, doi:10.3389/fendo.2019.00414). Enfants : B12 et folates sériques inversement associés à l'IMC, à la masse grasse tronculaire et totale ; OR d'obésité 0,48 (0,31–0,77) au B12 le plus haut (Gunanti 2014, doi:10.3945/jn.114.201202). Et un apport mécaniste neuf : la privation maternelle en B12 aggrave l'obésité de la descendance **via la perte de *Bifidobacterium pseudolongum*** et de son acétate, réversible par restauration précoce (Liu 2026, Cell Metab, doi:10.1016/j.cmet.2026.06.022).

**5g. Ce que je n'ai pas vérifié.** Je voulais relier B12 et oxydation des graisses par l'accumulation de méthylmalonyl-CoA et l'inhibition de CPT1. **Mes recherches n'ont pas ramené l'article qui l'établit** ; je laisse cette voie de côté. À lire avant d'y revenir : Cell Metab 2025, « The emerging role of dysregulated propionate metabolism and methylmalonic acid in metabolic disease, aging, and cancer » (PMID 39908986).

**5h. Le décalage.** Les essais de B12 portent sur l'anémie et la neuropathie ; le poids n'y est pas une issue. Les données d'association existent et sont concordantes dans trois populations. **Aucun essai de réplétion en B12 avec le poids, l'appétit ou les fringales comme critère principal n'a été trouvé.** C'est un trou de taille, et peu coûteux à combler.

---

## 6. Zinc : le nutriment orexigène, et pourquoi cela n'implique pas la prise de poids

**6a. Place.** Le zinc est, de tout le relevé, celui qui augmente le plus clairement la faim. Il n'est pas le résultat étonnant de cette note et ne doit pas être présenté comme tel.

**6b. Ce que dit le corpus, majoritairement :** la faim monte. « Zinc supplementation makes me insatiably hungry » (`t7aw4y`) ; « Any ideas why zinc caused my hunger levels to go off the roof? » (`18pnx1m`, 22 mg picolinate) ; « Before zinc I could literally not eat for the entire day and feel fine » (`1j54mig`) ; une diététicienne le prescrit explicitement pour **restaurer les signaux de faim** (`keteqkv`).

**6c. Et le sens inverse, chez l'excès ou le déséquilibre cuivre :** 50 mg/j deux mois → « my appetite just shot to shit » (`nrfyn9l`) ; picolinate qui ouvre l'appétit deux semaines puis l'effondre (`1icivaw`).

**6d. Le symptôme signature**, récurrent et cohérent avec la clinique : perte du goût, **dégoût de la viande**, et le modèle explicatif que les gens se transmettent — zinc → HCl gastrique → vidange → sensation d'être prêt à manger (`lsnu44z`, `khp4iel`).

**6e. La distinction qui compte, et c'est elle qui sauve le zinc d'un contresens** (point de Perig) : **appétit en hausse n'est pas poids en hausse**. Ce que le zinc restaure, c'est la *signalisation*, pas la quantité. Quelqu'un qui ne sent rien de la journée puis mange sans faim le soir n'a pas un petit appétit : il a un appétit déconnecté. Le remettre en marche peut faire manger plus de **repas** et moins au **total**, et surtout autrement.

**6f. Le corpus contient le cas pur.** r/CarnivoreDiet `1klagqv` (425 points), dix mois, 150 livres reprises en quatre ans, lymphœdème, diabète, hypertension : « **I didn't even eat a LOT, I just didn't move, at ALL. I eat more now and am never hungry.** » Manger plus, et l'immobilité comme variable propre, dans la même phrase.

**6g. Et la règle apprise collectivement** (`1qlwlpb`, 267 points) : qui arrive d'une restriction aura une faim accrue en changeant de régime — « **It's your body's way of trying to get all the nutrients it missed out on when you were restricting.** » Une théorie du manque formulée par des profanes, qui n'a de place dans aucun essai.

**6h. Littérature.** Carence associée : zinc sérique significativement plus bas chez les obèses, enfants et adultes (Gu 2019, doi:10.1007/s00394-018-1876-x). Poids : méta-analyse dose-réponse de 27 essais, **aucun effet global** ; en sous-groupe, +1,02 kg chez les dialysés et −0,55 kg chez les personnes en surpoids, cette dernière disparaissant après normalisation sur la durée (Abdollahi 2020, doi:10.1093/advances/nmz084). Un ECR avec 30 mg/j sur 15 semaines et régime hypocalorique trouve une baisse du poids, du tour de taille, de la hsCRP, de l'HOMA-IR **et du score d'appétit** (Khorsandi 2019, doi:10.1186/s13098-019-0497-8).

**6i. Mécanisme, et sa limite.** La relation zinc–leptine–NPY est ancienne (Baltaci 2012, doi:10.4103/2230-8210.105579). Mais Williamson 2002 (doi:10.1080/10284150290007100) est le point intéressant : chez le rat carencé, **le NPY injecté ne restaure pas la prise alimentaire** — « there appears to be another undefined factor that limits food intake in zinc deficiency ». Personne n'a nommé ce facteur. Redhai 2020 (Nature, doi:10.1038/s41586-020-2111-5) décrit chez la drosophile un **senseur intestinal du zinc** (Hodor, canal chlorure sensible au zinc) qui commande la prise alimentaire et la croissance ; les auteurs précisent eux-mêmes que ces gènes sont spécifiques aux insectes.

**6j. Décalage.** La littérature mesure **le poids** et conclut « pas d'effet » ; les gens décrivent **la faim, le goût, l'acidité gastrique et l'envie de viande**, c'est-à-dire ce que le modèle animal dit perturbé et ce que les essais ne mesurent pas. Et la direction de l'effet dépend de l'état de départ, qu'aucun essai ne stratifie : une moyenne vaut alors zéro par construction.

**6k. Prudence.** Huang 2017 (doi:10.3390/nu9101138) : la supplémentation chronique à forte dose chez la souris **augmente l'adiposité viscérale et double la leptine sérique** sans changer le poids. Personne ne relie cela aux gens qui prennent 50 mg/j pendant des années sur la foi d'un test gustatif non validé.

---

## 7. Les liposolubles : séquestrer n'est pas disposer

**7a. L'hypothèse** (Perig, 28 décembre) : la masse adipeuse hypertrophique séquestre les vitamines liposolubles, **et cela ne signifie pas qu'elle en obtienne assez pour elle-même**. Stock tissulaire élevé et économie cellulaire pauvre peuvent coexister, puisque le stock est réparti sur un volume et un nombre de cellules énormes. C'est une dilution *à l'intérieur* du tissu, et non seulement dans le corps.

**7b. Vitamine E, cas le mieux démontré.** Violet et Traber, JCI Insight 2020 (doi:10.1172/jci.insight.133309) : α-tocophérols deutérés chez des femmes avec stéatose hépatique liée à l'obésité contre témoins saines. Le taux d'**entrée** hépatique est le même ; le taux de **relargage** initial est significativement réduit (P < 0,001), de même que la sortie hépatique globale. In vitro, l'α-tocophérol fluorescent se localise dans les gouttelettes lipidiques des hépatocytes chargés. Le dépôt capte et ne rend pas. Et les auteurs tirent eux-mêmes la généralisation : « **Our findings raise the possibility that hepatosteatosis may similarly alter hepatic physiology of other fat-soluble vitamins.** » L'hypothèse de 7a est donc la phrase de conclusion de l'équipe de référence, et personne ne l'a testée pour A, D et K.

**7c. Et le « taux normal, carence réelle » est explicite.** Traber, Adv Nutr 2014 (doi:10.3945/an.114.006254) : l'α-tocophérol circule porté par les lipoprotéines ; quand les lipides plasmatiques montent, **les transporteurs montent et l'α-tocophérol sérique monte avec eux**, sans rien livrer aux tissus. Ses mots : « adequacy of human vitamin E status **cannot** be assessed from circulating α-tocopherol concentrations » ; « abnormal lipoprotein metabolism **does not necessarily increase α-tocopherol delivery to tissues** ». Preuve fonctionnelle dans Traber 2017 (Am J Clin Nutr, doi:10.3945/ajcn.116.138495), croisé en double aveugle, 10 sains contre 10 syndrome métabolique, même dose marquée de 15 mg : les seconds excrètent **41 % moins d'α-CEHC**, **63 % moins de d6-α-CEHC**, **58 % moins de d6-α-CMBHC**, avec une AUC plasmatique du catabolite inférieure de 52 %. Les catabolites sont inversement corrélés à la CRP (r = −0,70), à l'IL-10 et à l'IL-6. Titre et conclusion : le syndrome métabolique **augmente le besoin alimentaire** en α-tocophérol.

**7d. Et mobiliser la graisse n'ouvre pas le stock.** Hamułka 2019 (Clin Nutr, doi:10.1016/j.clnu.2018.07.011), 60 adultes en surpoids ou obèses, six semaines d'amaigrissement : l'α-tocophérol plasmatique **baisse** (P = 0,006), la glutathion peroxydase et la capacité antioxydante totale baissent, et à la fin **78 % des femmes et 68 % des hommes** sont sous 20 µmol/L. Les auteurs concluent à un besoin alimentaire plus élevé chez l'obèse. C'est 7a, mesuré.

**7e. Vitamine A.** Ma 2022 (Front Nutr, doi:10.3389/fnut.2022.824193), 976 sujets obèses : **49 % en carence marginale** (200–300 ng/ml) et **9 % en carence franche** (≤ 200). Près de six sur dix sous la normale dans une population tout sauf sous-alimentée en calories. Et le lien avec le fil thermique de 9 : vitamine A corrélée négativement à la TSH (r = −0,151 ; P = 0,006) et positivement à la FT4 (r = 0,228 ; P < 0,001) ; 37 % de la cohorte a une hypothyroïdie infraclinique et ce groupe a la vitamine A la plus basse ; après sleeve, la TSH passe de 4,43 à 2,63 mU/L à trois mois pendant que la vitamine A remonte. Complication : le RBP4 est à la fois le transporteur du rétinol et une adipokine qui monte dans l'obésité, et son récepteur STRA6 est un récepteur de **signalisation** JAK2/STAT, pas un simple transporteur (Noy 2016). Un RBP4 élevé peut donc se lire à tort comme un statut A convenable.

**7f. Vitamine K, et ici le bon design a été fait.** Knapen 2018 (Eur J Clin Nutr, doi:10.1038/ejcn.2017.146), randomisé contre placebo sur **trois ans**, 214 femmes ménopausées, MK-7 180 µg/j. Effet global sur la composition corporelle : **nul**. Mais les auteurs ont stratifié sur le **marqueur fonctionnel**, la carboxylation de l'ostéocalcine : chez les « bons répondeurs » (hausse supérieure à la médiane), baisse de la masse grasse abdominale et de la surface viscérale estimée, et hausse de l'adiponectine, contre placebo **et** contre les mauvais répondeurs. C'est le résultat le plus instructif de la note, et pas pour la vitamine K : un essai nul en moyenne devient positif dès qu'on sépare ceux chez qui le nutriment a **effectivement travaillé**. C'est la stratification que les essais de vitamine D n'ont jamais faite. Appui mécaniste : Ding 2018 (Obesity, doi:10.1002/oby.22206), les souris mutantes pour l'époxyde réductase Vkorc1l1 ont un rapport graisse/poids nettement plus bas, une leptine effondrée et un tissu adipeux blanc sous-développé ; la K2 intracellulaire y est augmentée et inhibe l'adipogenèse.

**7g. Ce qui contredit en partie la version « piège ».** Deux mesures directes vont contre l'idée d'un stock verrouillé. Drincic 2012 (Obesity, doi:10.1038/oby.2011.404), 686 adultes : un ajustement **hyperbolique** de la 25(OH)D contre le **poids total** supprime entièrement la part de variance liée à l'obésité, mieux que tout modèle linéaire, y compris sur l'IMC ; conclusion des auteurs, « dilution volumétrique » et **aucune preuve de séquestration** du cholécalciférol. Best 2021 (Am J Clin Nutr, doi:10.1093/ajcn/nqaa295) : par LC-MS/MS, les concentrations de vitamine D3 dans le **sérum** et dans le **tissu adipeux sous-cutané** sont corrélées et la dose-réponse adipeuse reproduit la sérique. Limites de cette seconde étude, à écrire : **15 personnes, 3 mois, sous-cutané seulement** (pas de viscéral), et dosage de la **vitamine D3 mère**, pas de la 25(OH)D ni du calcitriol.

**7h. Ce que cela laisse debout de l'hypothèse.** La version « réservoir piégé et inaccessible » n'est pas soutenue pour la vitamine D. La version forte l'est : **le dosage circulant ne dit pas le besoin**, et une même valeur ne veut pas dire la même chose chez une personne de 60 kg et une de 130 kg, puisque la relation est hyperbolique avec le poids. Le décalage n'est pas entre le sang et la graisse, il est entre **le taux et le besoin**. Et pour la vitamine E, où la mesure a été faite, la séquestration, elle, est démontrée (7b).

**7i. Le trou, nommé par les auteurs eux-mêmes.** Mutt 2014 : « the molecular basis of the interactions of 1,25(OH)₂D₃, VDBP and nuclear VDR after sequestration in adipose tissue and their regulations are still unclear ». Personne n'a mesuré, chez l'humain obèse, **le calcitriol intra-adipeux, l'activité de CYP27B1 et CYP24A1, et l'occupation du VDR dans le tissu hypertrophique**, ni le contenu en vitamines rapporté **au nombre de cellules** plutôt qu'au gramme.

---

## 8. Thiamine et le groupe mitochondrial

**8a.** Deux références recadrent le groupe. Kerns 2015, *Thiamin deficiency in people with obesity* (Adv Nutr, PMID 25770253, **titre seulement**) ; et Liu 2014, *Thiamine deficiency induces anorexia by inhibiting hypothalamic AMPK* (Neuroscience, PMID 24607345, **titre seulement**) : la carence en thiamine **coupe** l'appétit par l'AMPK hypothalamique. À lire au résumé avant usage.

**8b.** Marrs et Lonsdale, *Hiding in Plain Sight: Modern Thiamine Deficiency* (Cells 2021, doi:10.3390/cells10102595, **résumé**), donnent la forme générale de l'argument du site : demi-vie très courte, stockage limité, dégradation par les produits de la vie moderne, et surtout — « measurable thiamine deficiency has been observed across multiple patient populations with **incidence rates ranging from 20% to over 90%** depending upon the study. **This suggests that the RDA requirement may be insufficient to meet the demands of modern living.** » C'est l'apport de référence lui-même qui est mis en cause, par des cliniciens, chiffres à l'appui.

**8c. Corpus**, faible mais net : 33 messages après filtrage pour thiamine, benfotiamine, TTFD, carnitine, CoQ10, riboflavine, acide lipoïque. Riboflavine 25 mg : « **It makes me warmer (I used to have cold hands/feet)** », avec vasodilatation ressentie (`1ifpxef`). Carnitine : 110 livres (`hjjlcnv`), 80 livres (`kzfdgep`), et « blocks cravings » revenant plusieurs fois.

---

## 9. Froid, chaleur, envie de bouger

**9a.** Relevé demandé par Perig : **741 messages** où une phrase thermique ou motrice se trouve à moins de 300 caractères d'un nutriment, avec un marqueur avant/après — **420 thermiques, 321 moteurs**.

**9b. Le cas le plus parlant pour le décalage**, iode, `erxiql9` : « My entire life I've had freezing cold hands and feet but now I don't anymore. They're warm now. … **Levothyroxine didn't fix any of this stuff despite my blood levels being "normal".** » Le traitement reconnu normalise le marqueur sans corriger le symptôme ; le nutriment non reconnu corrige le symptôme.

**9c. Autres.** Magnésium : « I was always cold, my hands and feet are warmer now » (`giv7hgn`). Ferritine à 42 ng/ml, jugée normale, avec **intolérance à la chaleur et à l'effort**, perte d'appétit et fatigue extrême (`1kwaeuq`). B12 : jambes qui refusent de bouger sans effort préalable, ce qui n'est pas de la fatigue mais une panne d'exécution (`1dh33e2`).

**9d. Pourquoi c'est une piste et pas un détail.** Le froid et l'envie de bouger sont les deux faces observables de la **dépense de repos** et de l'**activité spontanée** — les deux termes que les essais nutritionnels ne mesurent presque jamais, et qui suffiraient à expliquer une perte de poids sans aucun changement d'apport.

**9e. Et le trou est localisable.** La recherche « activité physique spontanée ou NEAT × carence nutritionnelle » ne ramène rien de pertinent, alors que « restriction de sommeil × ghréline » ramène 832 titres. La littérature possède le concept (thermogenèse adaptative, NEAT) et les nutriments (iode, sélénium, fer, thiamine, riboflavine) ; presque personne ne les croise.

---

## 10. Effets psychologiques, relevés en même temps

**10a. Principe** (consigne de Perig) : dans la plupart des récits forts, le changement psychique **précède** ou accompagne le changement de poids, et c'est souvent lui que la personne raconte en premier. Chaque fiche doit donc porter une ligne « ce qui a changé dans la tête », au même rang que le poids.

**10b. Berbérine**, `1o5scwz` (382 points) : « **It turned off the food noise in my brain** … I eat, I take the berberine, and then… nothing. No urge to graze, no obsessive thoughts about what's next. … This stuff has somehow flipped the switch that's been stuck in the "hungry goblin mode" position for years. » Deux livres perdues, et elle dit que le poids n'est pas l'important. Même motif en `1oaduv9`.

**10c. NAC**, `17rv4a5` (164 points) : 1000 mg, « the urge for smoking just… stopped », arrêt du sucre, moins d'alcool, **25 livres en un mois**, « The hunger that I used to feel all day just disappeared. I was finally satiated. » Un seul composé et quatre comportements appétitifs qui tombent ensemble : cela désigne un mécanisme commun, pas un effet métabolique.

**10d. Vitamine D**, `ebycost` : motivation et levée du brouillard **d'abord**, poids ensuite. **SAMe** (5e) : anxiété d'abord. **B12** (5c) : anxiété nettement réduite, et un médecin qui proposait anxiolytiques et chirurgie.

**10e.** Pour la berbérine, le NAC et la SAMe, le résultat principal est psychologique et le poids est second. Les présenter comme des interventions de poids serait une erreur de catégorie.

---

## 11. Combinaisons : décevant sous forme de piles

**11a.** Recherche dédiée : messages où au moins quatre nutriments apparaissent autour d'une perte de poids, 379 résultats. **Dominés par les « rate my stack »**, qui n'apportent aucun résultat mesurable.

**11b. Les seuls cas exploitables** sont ceux où plusieurs **carences nommées** ont été corrigées ensemble. `n7keo67` : D3+K2, magnésium, vitamine C, oméga-3, enzymes, probiotiques, méthylfolate (et TRT), **87 livres**, avec correction documentée des carences en D, ferritine, B12, testostérone, fer et magnésium, et arrêt des traitements pour hypertension, cholestérol, anxiété, TDAH et dépression. `mmg502j` : B12 + D + TRT, 230 → 160 livres.

**11c. Évaluation.** L'approche combinée est **prometteuse cliniquement et inexploitable scientifiquement en l'état** : elle corrige plusieurs manques à la fois, ce qui est probablement ce qu'il faut faire chez une personne qui en cumule, mais elle rend l'attribution impossible, et la TRT est présente dans les deux meilleurs cas. Ce qui manquerait pour trancher : une correction **séquencée**, un manque à la fois, avec mesure entre chaque étape.

---

## 12. Contre-exemples, à garder en vue

**12a.** Reprise de poids sous B12 (`l8gbret`). Berbérine sans effet (`jsq2sh6`), et un cas où l'effet disparaît au changement de marque (`1lobjm5`, 31 livres puis faim revenue). Vitamine D qui baisse malgré 60 livres perdues (`jspnf3z`). Chrome, 30 livres en trois semaines (`nbdwg00`) : peu plausible, à écarter.

**12b.** Biais de sélection, non corrigé et non corrigeable ici : on poste quand ça marche. Les 258 auteurs du relevé vitamine D ne sont pas un échantillon.

---

## 13. Les auteurs qui portent ces hypothèses

**13a. Heaney** : l'apport de référence est fixé empiriquement et sans référent physiologique (3b) ; et pour la vitamine D, les essais doivent être construits sur la **concentration de 25(OH)D** et non sur la dose (« Vitamin D — baseline status and effective dose », NEJM 2012 ; « Why vitamin D clinical trials should be based on 25-hydroxyvitamin D concentrations », 2018 — **titres seulement**).

**13b. Ames** : théorie du triage, et sa dernière formulation, « Prolonging healthy aging: longevity vitamins and proteins » (PNAS 2018, doi:10.1073/pnas.1809045115, **résumé**) — un déficit modeste déclenche un rationnement intégré qui favorise les protéines de survie immédiate au détriment des protéines de longévité, d'où une accélération insidieuse du risque. C'est le socle conceptuel de tout ce qui précède.

**13c. Zemel** (4h), **Traber** (7b–7d), **Lonsdale et Marrs** (8b), **Elshorbagy** (le SAM sérique monte de 106 à 130 nmol/L en suralimentation, +42 % chez les plus forts preneurs de poids, corrélé au gain de masse grasse, doi:10.1038/nutd.2015.44 ; et la cystéine alimentaire augmente l'adiposité et abaisse la dépense chez la souris, doi:10.1016/j.jnutbio.2010.12.009), **Kahn et Kraus** (NNMT, Nature 2014, doi:10.1038/nature13198 : l'inactivation de la NNMT protège de l'obésité en augmentant la dépense énergétique, avec hausse du SAM et du NAD⁺ adipeux), **Baltaci** (6i).

**13d. Le médecin de r/VitaminD.** Un même auteur (pseudonyme haché `a9d814a889`, 3611 messages dans r/VitaminD et 392 dans r/Supplements) se présente comme médecin, dit traiter des milliers de patients et avoir écrit un livre. Sa thèse, reconstituée **uniquement depuis Reddit** : 30 000 UI/j, cible 100–140 ng/ml, seuil de 50 ng/ml pour « activer les effets autocrines », magnésium autant que toléré ; analogie de l'ours — la baisse de l'angle solaire fait chuter la vitamine D, ce qui augmente l'appétit, ralentit le métabolisme et augmente l'absorption des graisses pour l'hiver, et l'humain moderne serait en « mode hiver » permanent. Chiffres avancés : 8 à 10 livres par mois sans régime, « a dozen men lost 75 lbs in three months », « one woman lost 200 lbs over two years ». **À traiter comme une source unique, invérifiable, avec un intérêt commercial, et qui gonfle artificiellement le nombre de récits de perte sous vitamine D dans le corpus.** Son blog n'a pas pu être lu (0e). Son analogie saisonnière est toutefois la seule formulation explicite trouvée d'une hypothèse testable : l'appétit et la dépense comme fonctions du statut en vitamine D.

---

## 14. Les expériences à réclamer

**14a.** Doser **ensemble 25(OH)D, PTH et calcitriol**, avant et après recharge, chez des personnes obèses, avec l'appétit et la dépense de repos comme issues. Les essais mesurent l'approvisionnement et le résultat en sautant le mécanisme.

**14b.** Refaire la cinétique isotopique de Violet (7b) pour **A, D et K**.

**14c.** Mesurer le contenu du tissu adipeux **par cellule**, et non par gramme, et dans le **viscéral**.

**14d.** Mesurer la signalisation locale : calcitriol intra-adipeux, CYP27B1, CYP24A1, occupation du VDR dans le tissu hypertrophique (7i).

**14e.** Dans tout essai de nutriment, **stratifier sur le marqueur fonctionnel**, comme Knapen l'a fait (7f).

**14f.** Un essai de réplétion en **B12** avec l'appétit et les fringales comme critère principal (5h).

**14g.** Un protocole de correction **séquencée** des carences, une à la fois (11c).

---

## 15. Ce que ce relevé change pour le site

**15a.** Il donne une formulation neuve et vérifiable du décalage entre droit formel et droit effectif : **le dosage circulant n'est pas le besoin, et les essais qui s'en servent pour sélectionner et pour conclure ne peuvent pas voir ce que les gens décrivent.** Ce n'est pas une critique de principe de l'EBM, c'est une critique d'instrumentation, étayée nutriment par nutriment.

**15b.** Il fournit un exemple de « carence fonction par fonction » qui ne passe pas par la maladie de carence classique : l'appétit, la température, l'envie de bouger, les fringales et l'anxiété sont des fonctions qui défaillent avant le rachitisme et l'anémie macrocytaire, et aucune n'est mesurée.

**15c.** Il alimente directement la règle « lire l'oxydation et l'inflammation comme des manques » : chez Traber, les catabolites de la vitamine E sont **inversement corrélés à la CRP et à l'IL-6** (7c). L'inflammation ne coexiste pas avec le manque : elle en est la mesure indirecte.

**15d. Avant toute page du site**, il faut : lire en texte intégral les essais de réplication calcium/produits laitiers (4m-ii), les méta-analyses vitamine D et poids et VITAL (4e), et la revue Cell Metab 2025 sur l'acide méthylmalonique (5g). Rien de ce qui est marqué « titre seulement » en 0c ne doit sortir de cette note.
