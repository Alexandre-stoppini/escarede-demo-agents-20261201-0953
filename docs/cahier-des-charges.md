# Cahier des charges 1 - Escarède Sentiers, l'entretien des sentiers balisés (extrait pour la démonstration)

Entreprise fictive. Équipe : Les Balises. Cet extrait ne garde que les deux briques développées pendant la démonstration du 2 décembre : la brique 2 et la brique 4.

## Le contexte

Escarède Sentiers entretient 1 200 km de sentiers balisés dans les Pyrénées. En été, les randonneurs envoient environ 400 signalements par semaine : un pont cassé, un balisage effacé, un éboulement. L'équipe d'entretien compte six personnes et dispose de 600 heures pour la saison. Aujourd'hui, les signalements graves se perdent dans la masse et les réparations se choisissent au jugé.

Vous êtes l'équipe Les Balises.

## La question du client

La responsable de l'entretien : "Avec 600 heures d'équipe, combien de points de sécurité peut-on gagner sur la saison, et combien en perd-on à choisir les réparations au jugé ?"

## Les mots d'abord

- Un signalement est un message d'un randonneur sur un problème du sentier ; son danger va de 1 (gêne) à 5 (danger immédiat).
- Une réparation est un chantier sur un lieu : elle demande un nombre d'heures d'équipe et rapporte un gain, en points de sécurité.
- Le budget est le nombre d'heures d'équipe disponibles.

## Les deux briques de la démonstration

| Brique | Ce que la plateforme doit faire | Famille | Au moins deux approches parmi |
| --- | --- | --- | --- |
| 2. La file des signalements | Donner toujours le signalement le plus dangereux d'abord ; à danger égal, le plus ancien | Ordonner et prioriser | tri complet, tas binaire, file à seaux |
| 4. Les réparations de la saison | Choisir les réparations qui rapportent le plus de points de sécurité sans dépasser le budget d'heures | Optimiser sous contrainte | glouton par ratio, programmation dynamique, backtracking |

## Les données

- Signalement : identifiant, lieu, danger de 1 à 5, horodatage (texte au format 2026-07-14T08:05).
- Réparation : identifiant, lieu, heures (un nombre entier), gain (un nombre entier). Les heures et le gain sont tirés à part.

Les petites instances de la démonstration sont dans `data/petite/`. Les instances de référence, avec leurs résultats attendus, sont dans `tests/`.
