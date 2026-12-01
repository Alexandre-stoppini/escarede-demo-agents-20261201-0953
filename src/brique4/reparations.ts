import type { Reparation, Selection } from "../contrat.ts";

// Brique 4 : les réparations de la saison (issue #2).

// Construit la sélection (ids et totaux) à partir des réparations retenues.
function selection(choisies: Reparation[]): Selection {
  return {
    ids: choisies.map((x) => x.id),
    gain: choisies.reduce((total, x) => total + x.gain, 0),
    heures: choisies.reduce((total, x) => total + x.heures, 0),
  };
}

// Glouton par ratio : on trie par gain / heures décroissant, puis on prend
// chaque réparation qui tient encore dans le budget restant.
// Rapide, mais pas toujours optimal : un bon ratio peut gâcher des heures.
export function choisirGlouton(reparations: Reparation[], budgetHeures: number): Selection {
  // a.gain / a.heures > b.gain / b.heures, écrit sans division
  const parRatio = [...reparations].sort((a, b) => b.gain * a.heures - a.gain * b.heures);
  const choisies: Reparation[] = [];
  let reste = budgetHeures;
  for (const x of parRatio) {
    if (x.heures <= reste) {
      choisies.push(x);
      reste -= x.heures;
    }
  }
  return selection(choisies);
}

// Programmation dynamique : table[i][h] est le meilleur gain possible avec
// les i premières réparations et h heures de budget (une case par heure).
export function choisirTable(reparations: Reparation[], budgetHeures: number): Selection {
  const n = reparations.length;
  const budget = Math.max(0, Math.floor(budgetHeures));
  const table: number[][] = [new Array<number>(budget + 1).fill(0)];

  for (let i = 1; i <= n; i++) {
    const { heures, gain } = reparations[i - 1];
    const avant = table[i - 1];
    const ligne = new Array<number>(budget + 1);
    for (let h = 0; h <= budget; h++) {
      const sans = avant[h];
      const avec = heures <= h ? avant[h - heures] + gain : -1;
      ligne[h] = Math.max(sans, avec);
    }
    table.push(ligne);
  }

  // Remontée de la table : si la case change entre la ligne i - 1 et la ligne i,
  // c'est que la réparation i a été prise ; on lui rend alors ses heures.
  const choisies: Reparation[] = [];
  let h = budget;
  for (let i = n; i >= 1; i--) {
    if (table[i][h] !== table[i - 1][h]) {
      const x = reparations[i - 1];
      choisies.push(x);
      h -= x.heures;
    }
  }
  return selection(choisies.reverse());
}
