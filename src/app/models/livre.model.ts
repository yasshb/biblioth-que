// src/app/models/livre.model.ts


export interface Livre {
  id?: number;
  titre: string;
  auteur: string;
  annee: number;
  disponible: boolean;
}
