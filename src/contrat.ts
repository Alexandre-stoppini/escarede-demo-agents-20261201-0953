// Le contrat entre les briques : écrit par l'équipe avant de répartir le travail.
// Il ne se modifie que par un ticket dédié, jamais au passage d'un autre ticket.

export type Signalement = {
  id: string;
  lieu: string;
  danger: number; // de 1 (gêne) à 5 (danger immédiat)
  horodatage: string; // "2026-07-14T08:05" : l'ordre du texte est l'ordre du temps
};

// Brique 2 : la file des signalements.
// suivant() rend le plus dangereux ; à danger égal, le plus ancien ; null si la file est vide.
export interface FileSignalements {
  ajouter(s: Signalement): void;
  suivant(): Signalement | null;
  taille(): number;
}

export type Reparation = {
  id: string;
  lieu: string;
  heures: number; // heures d'équipe, un nombre entier
  gain: number; // points de sécurité, un nombre entier
};

// Brique 4 : les réparations de la saison.
// ids : les réparations choisies, dans n'importe quel ordre ; gain et heures : leurs totaux.
export type Selection = {
  ids: string[];
  gain: number;
  heures: number;
};

export type ChoisirReparations = (reparations: Reparation[], budgetHeures: number) => Selection;
