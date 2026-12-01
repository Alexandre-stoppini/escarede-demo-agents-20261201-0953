// La commande unique de l'application. Les deux briques y sont branchées dès le départ :
// pendant le sprint, personne n'a besoin de modifier ce fichier.
import { readFileSync } from "node:fs";
import { creerFile } from "./brique2/file.ts";
import { choisirGlouton, choisirTable } from "./brique4/reparations.ts";

const AIDE = [
  "Escarède Sentiers - la commande unique",
  "  node src/cli.ts brique2 <signalements.json>          la file, du plus dangereux au moins dangereux",
  "  node src/cli.ts brique4 <reparations.json> <heures>  les réparations choisies, par méthode",
].join("\n");

const [commande, fichier, argument] = process.argv.slice(2);

if (!commande || commande === "--aide") {
  console.log(AIDE);
} else if (commande === "brique2") {
  const file = creerFile();
  for (const s of JSON.parse(readFileSync(fichier, "utf8"))) file.ajouter(s);
  for (let s = file.suivant(); s !== null; s = file.suivant()) {
    console.log(`danger ${s.danger}  ${s.horodatage}  ${s.id}  ${s.lieu}`);
  }
} else if (commande === "brique4") {
  const reparations = JSON.parse(readFileSync(fichier, "utf8"));
  const budget = Number(argument);
  for (const [nom, choisir] of [["glouton", choisirGlouton], ["table", choisirTable]] as const) {
    const sel = choisir(reparations, budget);
    console.log(`${nom.padEnd(8)} gain ${sel.gain}  heures ${sel.heures}/${budget}  ${[...sel.ids].sort().join(" ")}`);
  }
} else {
  console.error(`Commande inconnue : ${commande}\n${AIDE}`);
  process.exit(2);
}
