import { Injectable } from '@angular/core';
import Dexie, { type Table } from 'dexie';

// Entidad guardada en la base de datos del navegador (IndexedDB)
export interface IdeaGuardada {
  id: number;
  titulo: string;
  descripcion: string;
}

// Base de datos Dexie, inyectable en componentes y servicios
@Injectable({ providedIn: 'root' })
export class PortafolioDB extends Dexie {
  ideas!: Table<IdeaGuardada, number>;

  constructor() {
    super('portafolio-sharon');
    this.version(1).stores({ ideas: 'id, titulo' });
    this.ideas = this.table('ideas');
  }
}
