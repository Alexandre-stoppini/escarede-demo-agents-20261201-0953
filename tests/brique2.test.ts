// Brique 2, l'instance de référence : écrite par l'équipe avant le code (issue #1).
import { test } from "node:test";
import assert from "node:assert/strict";
import { creerFile } from "../src/brique2/file.ts";
import type { Signalement } from "../src/contrat.ts";

const s = (id: string, danger: number, horodatage: string): Signalement =>
  ({ id, lieu: `Lieu ${id}`, danger, horodatage });

test("le plus dangereux sort d'abord", () => {
  const f = creerFile();
  f.ajouter(s("S1", 2, "2026-07-14T08:00"));
  f.ajouter(s("S2", 5, "2026-07-14T08:05"));
  f.ajouter(s("S3", 3, "2026-07-14T08:10"));
  assert.deepEqual([f.suivant()?.id, f.suivant()?.id, f.suivant()?.id], ["S2", "S3", "S1"]);
});

test("à danger égal, le plus ancien sort d'abord", () => {
  const f = creerFile();
  f.ajouter(s("S4", 4, "2026-07-14T09:00"));
  f.ajouter(s("S5", 4, "2026-07-14T08:30"));
  assert.equal(f.suivant()?.id, "S5");
  assert.equal(f.suivant()?.id, "S4");
});

test("une file vide rend null", () => {
  const f = creerFile();
  assert.equal(f.suivant(), null);
  f.ajouter(s("S6", 1, "2026-07-14T10:00"));
  f.suivant();
  assert.equal(f.suivant(), null);
});

test("taille suit les ajouts et les sorties", () => {
  const f = creerFile();
  assert.equal(f.taille(), 0);
  f.ajouter(s("S7", 3, "2026-07-14T11:00"));
  f.ajouter(s("S8", 1, "2026-07-14T11:05"));
  assert.equal(f.taille(), 2);
  f.suivant();
  assert.equal(f.taille(), 1);
});

test("1 000 signalements sortent dans l'ordre, ajouts et sorties mêlés", () => {
  let graine = 2026;
  const hasard = () => (graine = (graine * 1103515245 + 12345) % 2147483648) / 2147483648;
  const f = creerFile();
  const attendus: Signalement[] = [];
  const sortis: string[] = [];
  const ordre = (a: Signalement, b: Signalement) =>
    b.danger - a.danger || (a.horodatage < b.horodatage ? -1 : a.horodatage > b.horodatage ? 1 : 0);
  for (let i = 0; i < 1000; i++) {
    const minute = String(i % 60).padStart(2, "0");
    const heure = String(6 + Math.floor(i / 60) % 14).padStart(2, "0");
    const jour = String(1 + Math.floor(i / 840)).padStart(2, "0");
    const x = s(`T${i}`, 1 + Math.floor(hasard() * 5), `2026-07-${jour}T${heure}:${minute}`);
    f.ajouter(x);
    attendus.push(x);
    if (hasard() < 0.3) {
      attendus.sort(ordre);
      sortis.push(f.suivant()!.id);
      assert.equal(sortis.at(-1), attendus.shift()!.id);
    }
  }
  attendus.sort(ordre);
  for (const x of attendus) assert.equal(f.suivant()?.id, x.id);
  assert.equal(f.taille(), 0);
});
