// Brique 4, l'instance de référence : écrite par l'équipe avant le code (issue #2).
import { test } from "node:test";
import assert from "node:assert/strict";
import { choisirGlouton, choisirTable } from "../src/brique4/reparations.ts";
import type { Reparation, Selection } from "../src/contrat.ts";

const r = (id: string, heures: number, gain: number): Reparation => ({ id, lieu: `Lieu ${id}`, heures, gain });
const trie = (sel: Selection) => ({ ...sel, ids: [...sel.ids].sort() });

// Le piège du glouton : P a le meilleur rapport (9 / 6 = 1,5) mais Q et R ensemble font mieux.
const P = r("P", 6, 9);
const Q = r("Q", 5, 7);
const R = r("R", 5, 7);

test("le glouton prend P puis ne peut plus rien prendre : 9 points", () => {
  assert.deepEqual(trie(choisirGlouton([P, Q, R], 10)), { ids: ["P"], gain: 9, heures: 6 });
});

test("la table trouve Q et R : 14 points pour 10 heures", () => {
  assert.deepEqual(trie(choisirTable([P, Q, R], 10)), { ids: ["Q", "R"], gain: 14, heures: 10 });
});

test("une réparation plus longue que le budget n'est jamais choisie", () => {
  const X = r("X", 12, 100);
  for (const choisir of [choisirGlouton, choisirTable]) {
    assert.ok(!choisir([X, Q], 10).ids.includes("X"));
  }
});

test("sans réparation, rien n'est choisi", () => {
  for (const choisir of [choisirGlouton, choisirTable]) {
    assert.deepEqual(choisir([], 10), { ids: [], gain: 0, heures: 0 });
  }
});

test("sur 200 petites instances, la table trouve le meilleur choix et le glouton ne fait jamais mieux", () => {
  let graine = 7;
  const hasard = () => (graine = (graine * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let k = 0; k < 200; k++) {
    const n = 1 + Math.floor(hasard() * 9);
    const liste = Array.from({ length: n }, (_, i) => r(`E${i}`, 1 + Math.floor(hasard() * 8), 1 + Math.floor(hasard() * 12)));
    const budget = Math.floor(hasard() * 20);
    // la référence : tout essayer, possible ici puisque n vaut 9 au plus
    let meilleur = 0;
    for (let masque = 0; masque < 1 << n; masque++) {
      let h = 0, g = 0;
      for (let i = 0; i < n; i++) if (masque & (1 << i)) { h += liste[i].heures; g += liste[i].gain; }
      if (h <= budget && g > meilleur) meilleur = g;
    }
    const table = choisirTable(liste, budget);
    const glouton = choisirGlouton(liste, budget);
    assert.equal(table.gain, meilleur, `instance ${k}`);
    assert.ok(table.heures <= budget && glouton.heures <= budget, `instance ${k} : budget dépassé`);
    assert.ok(glouton.gain <= meilleur, `instance ${k}`);
    for (const sel of [table, glouton]) {
      const choisies = liste.filter((x) => sel.ids.includes(x.id));
      assert.equal(choisies.reduce((a, x) => a + x.gain, 0), sel.gain, `instance ${k} : gain mal compté`);
      assert.equal(choisies.reduce((a, x) => a + x.heures, 0), sel.heures, `instance ${k} : heures mal comptées`);
    }
  }
});
