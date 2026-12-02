import { Idea } from './idea';

// Una idea con sus propios contadores de votos
export interface IdeaVotable extends Idea {
  votosFavor: number;
  votosContra: number;
}

// Lo que emite el formulario cuando se crea una idea
export interface NuevaIdea {
  titulo: string;
  descripcion: string;
}
