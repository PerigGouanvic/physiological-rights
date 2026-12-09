# Réception d'un rapport Kagi — le rail d'une session

> Checklist pour toute nouvelle session qui traite un rapport de recherche (Kagi ou autre).
> Le durable vit dans le dépôt : une session neuve lit `CLAUDE.md`, ce protocole et les
> fiches `_sources/` existantes, puis reprend. Pas besoin de recoller le contexte d'une
> session précédente.

## Amorce

Dire : « groupe N, voici le rapport » + coller le rapport. (N = un des 22 groupes de
`README.md`.)

## Les étapes (méthode de `_lab/METHODE.md`)

1. **Verser en brut.** Copier le rapport tel quel dans `_lab/<sujet>/brut/`, horodaté
   (`kagi-AAAA-MM-JJ-<groupe>.md`). Rien n'est reformulé à cette étape.
2. **Vérifier, ne pas croire.** Chaque référence citée par le moteur est un *lead*. La
   passer sur PubMed (eutils) : PMID/DOI, auteurs, année, revue. Écarter ou marquer tout ce
   qui ne se confirme pas. Ne jamais présenter un résumé de moteur comme une lecture.
3. **Trier.** Séparer, dans une note de vérification : établi / contesté / seulement affirmé ;
   lu en entier / vu au résumé / secondaire ; et ce qui manque encore.
4. **Fiche source.** Pour chaque référence retenue et lue, créer `_sources/<id>.md` (format
   source-spec, extraits verbatim, `access` et `status` honnêtes).
5. **Signaler les manques.** Lister ce qu'il faudrait lire en entier, demander à Perig les
   PDF qu'il a, et ne pas combler par de l'approximation (règle « demander plutôt que
   contourner » de `CLAUDE.md`).

## Limites connues des sessions cloud

- **KB hors service** : le serveur MCP pointe vers un chemin Python local
  (`/home/perig/…`). Pas de recherche vectorielle ni Reddit ici ; ces recoupements se font
  sur la machine de Perig. PubMed (eutils), lui, fonctionne.
- Publier sur le site = fusionner dans `main` (branche publique), pas laisser sur une
  branche de travail.
