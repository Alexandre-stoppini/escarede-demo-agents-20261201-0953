# Escarède Sentiers - Les Balises

## Commandes
- Tests : npm test (Node 22.18 ou plus récent, sans dépendance).
- Une brique seule : node --test tests/brique2.test.ts ou node --test tests/brique4.test.ts

## Règles de l'équipe
- Un ticket, une branche, une brique : ne modifie que le dossier de la brique du ticket (src/brique2/ ou src/brique4/).
- Ne modifie ni src/contrat.ts ni src/cli.ts ni les tests : si l'un d'eux te semble faux, dis-le et arrête-toi.
- Le test de référence d'abord puis le code.
- N'ajoute aucune dépendance.
- Quand tu dis qu'un test passe, montre la commande lancée et sa sortie.
- Un commit par ticket ; son message finit par "Closes #<numéro de l'issue>".
