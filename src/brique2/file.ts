import type { FileSignalements, Signalement } from "../contrat.ts";

// Brique 2 : la file des signalements, avec un tas binaire (issue #1).
//
// Le tas est un tableau lu comme un arbre : le parent de la case i est en (i - 1) / 2,
// ses enfants en 2i + 1 et 2i + 2. Une seule règle : un parent passe toujours avant
// ses enfants. Le signalement à sortir est donc toujours dans la case 0.

// L'ordre d'arrivée départage deux signalements de même danger et de même horodatage.
type Case = { s: Signalement; arrivee: number };

// Vrai si a doit sortir avant b : le plus dangereux, puis le plus ancien, puis le premier arrivé.
function passeAvant(a: Case, b: Case): boolean {
  if (a.s.danger !== b.s.danger) return a.s.danger > b.s.danger;
  if (a.s.horodatage !== b.s.horodatage) return a.s.horodatage < b.s.horodatage;
  return a.arrivee < b.arrivee;
}

export function creerFile(): FileSignalements {
  const tas: Case[] = [];
  let arrivees = 0;

  const echanger = (i: number, j: number): void => {
    [tas[i], tas[j]] = [tas[j], tas[i]];
  };

  // Le signalement de la case i remonte tant qu'il passe avant son parent.
  const monter = (i: number): void => {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (!passeAvant(tas[i], tas[parent])) return;
      echanger(i, parent);
      i = parent;
    }
  };

  // Le signalement de la case i descend tant qu'un de ses enfants passe avant lui.
  const descendre = (i: number): void => {
    for (;;) {
      const gauche = 2 * i + 1;
      const droite = gauche + 1;
      let premier = i;
      if (gauche < tas.length && passeAvant(tas[gauche], tas[premier])) premier = gauche;
      if (droite < tas.length && passeAvant(tas[droite], tas[premier])) premier = droite;
      if (premier === i) return;
      echanger(i, premier);
      i = premier;
    }
  };

  return {
    // Le nouveau entre en dernière case, puis monte à sa place : O(log n).
    ajouter(s: Signalement): void {
      tas.push({ s, arrivee: arrivees++ });
      monter(tas.length - 1);
    },

    // La case 0 sort ; la dernière case prend sa place, puis descend : O(log n).
    suivant(): Signalement | null {
      if (tas.length === 0) return null;
      const tete = tas[0];
      const derniere = tas.pop()!;
      if (tas.length > 0) {
        tas[0] = derniere;
        descendre(0);
      }
      return tete.s;
    },

    taille(): number {
      return tas.length;
    },
  };
}
