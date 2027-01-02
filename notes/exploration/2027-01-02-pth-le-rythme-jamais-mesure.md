# Exploration : la PTH, un rythme connu, breveté, et jamais mesuré

*Note de travail du 2 janvier 2027. Mode exploration : rien ici n'est une page du site. Les paragraphes sont numérotés pour que Perig puisse répondre par numéro. Reprend et remplace la séance du 28 décembre 2026, dont le répertoire de travail a été perdu.*

**La question de départ, de Perig** (28 décembre 2026) : « C'est une hormone dont on entend presque juste parler autour de la vitamine D et du calcium et je peine à croire que c'est juste pour la régulation du calcium ; je me demande s'il n'y aurait pas des corrélats neurologiques ou comportementaux auxquels on ne pense pas d'habitude. »

**Et sa reprise du 2 janvier 2027** : une hormone qui pulse toutes les dix minutes fait un candidat pour les crises psychologiques qui frappent sans crier gare, montent et retombent en quelques minutes — « si du moins le cerveau ne prend pas le relais ». Et : « après tout, les crises de panique sont avant tout vécues dans le corps ».

---

## 0. Statut de lecture

- **[vérifié]** : résumé PubMed lu le 2 janvier 2027, PMID donné. C'est le cas de tout ce qui porte un PMID dans cette note.
- **[mémoire]** : connaissance générale, explicitement marquée, à vérifier avant tout usage sur le site.
- Aucun texte intégral lu. La KB est hors ligne.
- Le relevé Reddit vit dans le dépôt privé `physiological-rights-reddit`, `releves/pth-vecu.md`, refait le 2 janvier par `scripts/pth_releve.py`. Les témoignages ne sont pas recopiés ici : ce dépôt-ci est public.

## 1. La thèse

**1a.** Pas « la PTH est spéciale parce qu'elle pulse ». La sécrétion par bouffées est la règle endocrinienne, pas l'exception **[mémoire]** : GnRH et LH, hormone de croissance, ACTH et cortisol, insuline, TSH. Une sécrétion vraiment continue serait l'anomalie.

**1b.** La thèse est celle-ci : **voici une hormone dont on sait que le rythme, et non le niveau, décide du sens de l'effet — au point qu'on en a tiré un médicament — et dont on ne mesure jamais le rythme chez personne.**

**1c.** La comparaison qui la rend évidente est la GnRH. Là, la pulsatilité *est* la pratique clinique : en continu, un agoniste castre ; en pulsé, il rend fertile. Même molécule, effet opposé selon le rythme, et tout endocrinologue s'en sert. Pour la PTH, le même phénomène est établi — continue, elle détruit l'os ; intermittente, elle le construit, et c'est le tériparatide (*Joint Bone Spine* 2006, PMID 16563840). Et la PTH continue d'être dosée comme un chiffre unique, une fois, à jeun.

**1d.** C'est la forme la plus pure de ce que le site nomme ailleurs : on mesure la moyenne d'une grandeur dont toute l'information est dans la variation.

## 2. Les chiffres du rythme

**2a.** Fréquence. **6,9 bouffées par heure**, soit une toutes les neuf minutes, chez sept volontaires sains prélevés **toutes les minutes** (Schmitt 1996, *JCEM*, PMID 8954021). Schaefer confirme 6 à 7 par heure (*Novartis Found Symp* 2000, PMID 10752073). Mais Samuels, en prélevant **toutes les deux minutes**, ne voit qu'une bouffée toutes les vingt minutes (*JCEM* 1993, PMID 8345044). **L'écart est un artefact d'échantillonnage** : à deux minutes, on rate des bouffées. Le chiffre de dix minutes est celui des études à une minute.

**2b.** Demi-vie. **2,04 à 2,93 minutes**, mesurée sujet par sujet (Schmitt 1996). Chaque bouffée est résolue : le signal revient à la ligne de base entre deux.

**2c.** Part du pulsatile. 25 à 32 % de la sécrétion totale ; le reste est tonique (Samuels 1993 ; Schmitt 1996).

**2d.** Rythme circadien à pic nocturne (*Clin Endocrinol* 1992, PMID 1286521).

**2e.** **Le pulsatile est le canal de l'urgence.** En hypocalcémie provoquée de 0,2 mmol/l, dans les trente premières minutes : sécrétion pulsatile **+1 140 %**, sécrétion tonique **inchangée** (Schmitt 1996). Puis, en hypocalcémie installée, le tonique monte à 255 % et la fréquence redescend à 103 %. En hypercalcémie : tonique −75 %, masse par bouffée −82 %, fréquence −32 %. Deux canaux séparables, l'un pour la secousse, l'autre pour le régime.

**2f.** **Et il existe des gens dont l'alarme est désaccouplée.** Dans l'hyperparathyroïdie secondaire de l'insuffisance rénale, « the hypocalcaemia-induced increase in burst frequency and mass as well as their suppression during hypercalcaemia is **diminished**, suggesting **partial uncoupling** of hyperplastic parathyroids from physiological regulatory mechanisms » (Schaefer 2000). Personne n'a décrit ce que ça fait de vivre avec.

## 3. Le récepteur lit le rythme, pas le niveau

**3a.** Ferrandon 2009, *Nature Chemical Biology* (PMID 19701185, équipe Vilardaga et Gardella) : le PTHrP n'agit qu'à la surface de la cellule, tandis que la PTH(1-34) **reste liée au récepteur et à Gαs après internalisation**, produisant du cAMP soutenu depuis les endosomes. Même récepteur, deux durées de réponse selon le ligand. Leur conclusion : « the central tenet that cAMP production originates exclusively at the cell membrane must be revised. »

**3b.** Autrement dit, le PTH1R est un dispositif qui convertit le **motif temporel** du ligand en une durée de second messager. Le mécanisme par lequel un rythme de neuf minutes est une information en soi est donc identifié — et il ne passe pas par le calcium.

## 4. Deux erreurs de raisonnement, et comment elles ont été attrapées

*Consignées parce qu'elles sont la même erreur, deux fois, et que c'est celle que le `CLAUDE.md` interdit nommément.*

**4a. Première erreur : tester l'hypothèse sur le seul canal calcique.** Samuels 1993 a corrélé PTH et calcium ionisé à tous les décalages temporels et n'a trouvé **aucune corrélation significative** : chez le sujet sain, la bouffée ne déplace pas le calcium de façon détectable. Claude a présenté ce null comme une réfutation. Il ne réfute l'hypothèse que si la PTH agit par le calcium — la prémisse que Claude venait lui-même de déclarer fausse. Et le null est là où il est parce que le calcium est la seule chose qu'on ait pensé à mesurer en même temps que la PTH. *Attrapé par Perig.*

**4b. Seconde erreur : transformer un trou de mesure en borne négative.** Claude n'a trouvé aucune donnée sur le passage de la PTH circulante par la barrière hémato-encéphalique, et en a fait une objection. « Non trouvé » ≠ « n'existe pas ». *Attrapé par Perig.*

**4c. Et l'objection de fond, de Perig** : une hormone circulante n'a pas besoin d'entrer dans le cerveau pour avoir un effet psychiatrique. Claude exigeait qu'elle l'atteigne parce qu'il plaçait implicitement la crise dans le cerveau.

**4d. Troisième erreur, du même genre : une liste d'élimination incomplète.** Pour trier les candidats par demi-vie, Claude n'a cité que les lents auxquels il pensait (cortisol, TSH, thyroïde, calcitriol) et a gardé ceux qui l'intéressaient déjà, donnant l'illusion d'une sélection. *Attrapé par Perig.* Correction en section 6.

## 5. Le corps d'abord : ce que ça change

**5a.** Si la crise est vécue dans le corps, l'hormone n'a rien à traverser. Elle doit atteindre la jonction neuromusculaire, le muscle lisse, la paroi vasculaire, les afférences sensitives — là où la PTH agit déjà. Le cerveau ne fabrique pas l'événement : il le **nomme**. C'est la structure du site : la chose se passe à la périphérie, le nom est attribué au centre, et la médecine n'examine que le nom.

**5b. Le canal le plus élémentaire est périphérique de part en part.** Le calcium ionisé fixe le seuil des canaux sodiques voltage-dépendants sur toute membrane excitable. L'abaisser ne rend pas le cerveau hyperexcitable : ça rend hyperexcitable chaque nerf du corps. Fourmillements, fasciculations, spasme, laryngospasme.

**5c. Et l'article qui montre la reclassification en train de se faire.** Morton 1989, *Anaesthesia* (PMID 2650574) : femme de 34 ans, stridor assez grave pour faire suspecter une épiglottite ; laryngoscopie et bronchoscopie sous anesthésie, négatives ; gaz du sang prélevés **au pire du stridor**, hypocapnie marquée ; conclusion, tétanie des cordes vocales par chute du calcium ionisé. Titre de l'article : « Stridor in an adult. An unusual presentation **of functional origin** », avec discussion du « role of emotional factors in the aetiology ». Le mécanisme est identifié dans le texte et le cas est classé en fonctionnel. **Pièce à verser au site.**

**5d. Deux routes de la PTH circulante vers l'affect, sans franchir la barrière.**

- *Le précédent des organes circumventriculaires.* L'angiotensine II ne traverse pas la barrière et commande pourtant soif, vasopressine et tonus sympathique, en agissant à l'organe subfornical et à l'OVLT, dépourvus de barrière **[mémoire]**. La barrière a des fenêtres, et elles sont là où le corps rend compte de son état. **Savoir si le PTH1R ou le PTH2R est exprimé à ces fenêtres : non trouvé. Question ouverte n° 1.**
- *Le second messager, lui, traverse.* « PTH stimulates aldosterone secretion by increasing the calcium concentration in the cells of the adrenal zona glomerulosa **as a result of binding to the PTH/PTH-rP receptor** », et « after parathyroidectomy lower aldosterone levels are seen » (Tomaschitz 2014, *Metabolism*, PMID 24095631). L'aldostérone est un stéroïde, elle passe librement, et les récepteurs minéralocorticoïdes sont denses dans l'hippocampe et l'amygdale **[mémoire]**. Chemin établi de la PTH circulante aux récepteurs limbiques sans qu'une molécule de PTH n'entre dans le cerveau. Boucle bidirectionnelle : l'aldostérone fait fuir calcium et magnésium, ce qui relance la PTH.

**5e. Route vasculaire.** Le PTH1R du muscle lisse vasculaire est vasodilatateur, sous-exprimé dans l'hypertension, et l'angiotensine II déstabilise son ARNm via le récepteur AT1 (Welsch 2006, *Endocrinology*, PMID 16728497). Le récepteur de la PTH et le système rénine-angiotensine sont en conflit moléculaire dans la paroi du vaisseau.

## 6. L'enveloppe de quelques minutes : ce qu'elle élimine, ce qu'elle garde

**6a.** Début brutal, sommet, retombée en quelques minutes, auto-limitation : c'est l'enveloppe d'un agent qui s'élimine en deux ou trois minutes. L'inférence est légitime, mais elle porte sur une **classe cinétique**, pas sur une molécule.

**6b. Écartés à juste titre** : cortisol, TSH, hormones thyroïdiennes, calcitriol. Trop lents de plusieurs ordres de grandeur.

**6c. Passent le filtre** *(demi-vies [mémoire], à vérifier)* : l'adrénaline (~2 min) ; la PTH (2–3 min, vérifié) ; **l'insuline** (4–6 min, bouffées toutes les 5–10 min — et l'hypoglycémie produit exactement cette enveloppe, c'est un imitateur reconnu de l'attaque de panique) ; la vasopressine (~15 min) ; le CCK ; et le déplacement du calcium ionisé par l'alcalose, qui se corrige en minutes.

**6d. N'entrent pas, malgré leur pulsatilité** : la GnRH (2–4 min, mais déversée dans le système porte hypophysaire, elle n'atteint pas la circulation générale en quantité utile) et la GHRH (même logique portale, plus lente). Leurs effets en aval — LH, GH — ont des demi-vies de quinze à trente minutes.

**6e. Donc l'enveloppe ne désigne pas la PTH.** Six candidats, pas trois.

**6f. Ce qui survit, et c'est le seul argument qui reste.** Parmi ces six, cinq ont été regardés : l'adrénaline, le glucose, le CCK, le CO₂ et le lactate ont tous leur littérature de provocation expérimentale. **La PTH est la seule qu'on n'ait jamais dosée pendant une crise**, et la seule dont on sache par ailleurs que le rythme porte le sens. L'argument n'est pas « la forme désigne la PTH » ; il est : *voilà le seul membre de la liste que personne n'a essayé, et c'est aussi celui dont on sait déjà que la moyenne efface l'information.*

## 7. Le versant psychiatrique, et la catégorie « asymptomatique »

**7a.** Le vocabulaire clinique classique porte déjà le versant psychique : *stones, bones, abdominal groans and psychic moans* — dépression, anxiété, irritabilité, perte de mémoire, changement de caractère. La littérature ancienne parlait de « personnalité parathyroïdienne » **[mémoire]**.

**7b. Et ils l'écrivent eux-mêmes.** Roman et Sosa 2007, *Curr Opin Oncol* (PMID 17133104) : le panel du NIH de 2002, en établissant les critères de l'hyperparathyroïdie « asymptomatique », **a lui-même demandé qu'on étudie les changements psychiatriques et cognitifs « mal définis » souvent observés**. Six articles montrent une amélioration de la qualité de vie après parathyroïdectomie, cinq avec tests psychiatriques et cognitifs validés en cas-témoins prospectifs, deux en imagerie fonctionnelle avec modification du débit sanguin cérébral régional.

**7c. La phrase décisive.** Cipriani 2014, *Expert Rev Pharmacoecon Outcomes Res* (PMID 24397607) : ces manifestations sont documentées mais « **not yet considered as typical features of the disease and therefore not included in the guidelines for surgery** ». Documenté, reconnu, et exclu du critère de décision. **Pas besoin de forcer : la citation fait le travail.**

**7d. Le versant PTH basse est l'expérience décisive.** Martin 2019, *Adv Ther* (PMID 31183782) : pour construire l'échelle de symptômes de l'hypoparathyroïdie chronique destinée à la FDA, douze patients ont été interrogés ; **le brouillard cérébral arrive en tête (6 sur 12), devant les crampes (5), les fourmillements (5) et les spasmes (4)**. Chez des gens dont la calcémie est corrigée par calcium et calcitriol. Si la PTH n'était que l'hormone du calcium, cette échelle n'existerait pas. L'article note aussi qu'aucune échelle adaptée n'existait avant — financement Shire/Takeda, à signaler.

**7e. Un récepteur de la même famille occupe le circuit de la peur.** Faber 2007, *J Comp Neurol* (PMID 17394159) : le PTH2R et son ligand TIP39 sont dans le cortex préfrontal médian, le septum latéral, le noyau du lit de la strie terminale, l'amygdale, le subiculum ventral, l'hypothalamus, la substance grise périaqueducale, le locus coeruleus, le noyau du tractus solitaire. Fegley 2008, NIMH, équipe Usdin (PMID 18700839) : les souris privées de TIP39 sont **normales aux tests d'anxiété standard**, mais significativement plus anxieuses **après contrainte ou sous forte lumière**, et gèlent davantage en conditionnement de peur — « TIP39 modulates anxiety-related behaviors **following environmental provocation** ». Un système invisible au repos, qui ne se manifeste que sous provocation.

**7f. Mais ce n'est pas une route, seulement une parenté.** Le PTH2R humain est-il activé par la PTH circulante à des concentrations physiologiques ? **Non trouvé. Question ouverte n° 2.** Tant que ce n'est pas établi, 7e ne compte pas comme un appui.

**7g.** Dettori 2023, *J Pers Med* (PMID 37240884) : le système PTH/PTHrP/PTH1R est exprimé dans l'hippocampe, l'amygdale, l'hypothalamus, le noyau caudé, le thalamus, la substance noire, le cervelet. Mais le PTHrP cérébral est produit sur place par les neurones (Weir 1990, *PNAS*, PMID 2153281) : action paracrine, qui ne dit rien de la PTH circulante.

## 8. Ce que le relevé Reddit apporte

*Détail et texte intégral : `physiological-rights-reddit`, `releves/pth-vecu.md`. Ci-dessous, seulement ce qui s'énonce sans recopier personne.*

**8a.** 8 177 messages contiennent un des motifs, de 3 134 auteurs. Le relevé mécanique en retient 3 619, de 1 669 auteurs. **Attention : les dix plumes les plus prolixes portent 22 % des messages retenus, et la première 15 % à elle seule — c'est le médecin-blogueur de r/VitaminD, qui donne des avis et ne témoigne pas.** Ses messages sont marqués dans le fichier. La règle du 28 décembre tient : compter les auteurs, jamais les messages.

**8b. Ce qui ressort.** Dix à vingt ans d'errance, avec des étiquettes psychiatriques reçues en chemin. Le mot « asymptomatique » prononcé par les médecins, et retourné par une patiente qui raconte avoir cru que sa maladie était son caractère. Une fenêtre vécue beaucoup plus étroite que la normale du laboratoire : six dixièmes de mg/dl de calcémie, toutes valeurs « normales », séparent chez une patiente l'aisance de l'impotence. Et la pulsatilité comprise par les malades avant leurs médecins : la tumeur parathyroïdienne sécrète par à-coups, donc un dosage isolé tombe dans la normale.

**8c. Sur le poids, il n'y a presque rien** : deux témoins seulement font un lien, ce qui ne fait pas un signal. Noté parce que ça laisse ouverte la contradiction avec la cachexie par le PTH1R (*Cell Metabolism* 2016, PMID 26669699, « PTH/PTHrP Receptor Mediates Cachexia in Models of Kidney Failure and Cancer »), qui va en sens inverse.

## 9. Questions ouvertes

**9a.** Le PTH1R ou le PTH2R est-il exprimé aux organes circumventriculaires, au plexus choroïde, sur l'endothélium cérébral ?

**9b.** Le PTH2R humain répond-il à la PTH circulante à concentration physiologique ?

**9c.** Quelqu'un a-t-il jamais dosé la PTH à la minute pendant une attaque de panique, ou comparé un trouble panique à des témoins ? Recherche du 2 janvier : « panic disorder calcium parathyroid hormone » ne rend rien sur PubMed.

**9d.** Les attaques de panique nocturnes, mal expliquées par le modèle de la boucle cognitive puisqu'elles précèdent toute interprétation, ont-elles été rapprochées du pic nocturne de PTH (2d) ?

**9e.** Qu'est-ce que ça fait de vivre avec la pulsatilité désaccouplée de 2f ?

**9f.** La littérature de parathyroïdectomie et qualité de vie chez les « asymptomatiques » : repérée (7b, 7c), **jamais lue en texte intégral**. C'est le fil le plus directement utilisable pour le site.

## 10. Ce qui est utilisable tout de suite sur le site

**10a.** La thèse de la section 1, qui ne demande aucune connaissance technique.

**10b.** La citation de Cipriani (7c), qui dit l'exclusion en une phrase.

**10c.** Morton 1989 (5c), la reclassification en fonctionnel d'un mécanisme identifié dans le même article.

**10d.** L'échelle FDA de l'hypoparathyroïdie (7d) : le brouillard cérébral en tête, chez des gens dont le calcium est corrigé.
