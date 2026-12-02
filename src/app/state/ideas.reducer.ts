import { createReducer, on } from '@ngrx/store';
import { IdeaVotable } from '../models/idea-votable';
import { agregarIdea, cargarIdeas, eliminarIdea, votarContra, votarFavor } from './ideas.actions';

export interface IdeasState {
  ideas: IdeaVotable[];
}

export const estadoInicial: IdeasState = {
  ideas: [
    { id: 1, titulo: 'Portafolio con identidad propia', descripcion: 'Un portafolio inmersivo y futurista, hecho con Angular, que refleje mi sello creativo.', votosFavor: 0, votosContra: 0 },
    { id: 2, titulo: 'Madurez para más especies', descripcion: 'Llevar el análisis de madurez con visión artificial a otras plantas aromáticas.', votosFavor: 0, votosContra: 0 },
    { id: 3, titulo: 'NEXXA-VIDA adaptativo', descripcion: 'Una experiencia de bienestar que se ajuste progresivamente a cada perfil.', votosFavor: 0, votosContra: 0 },
    { id: 4, titulo: 'CODEQuest con más mundos', descripcion: 'Ampliar el videojuego con nuevos retos de programación y bases de datos.', votosFavor: 0, votosContra: 0 },
  ],
};

// Reducer: funcion PURA. Recibe el estado y una accion, y devuelve un estado NUEVO (nunca modifica el original).
export const ideasReducer = createReducer(
  estadoInicial,

  // Agregar un elemento a la coleccion
  on(agregarIdea, (estado, { idea }) => ({ ...estado, ideas: [...estado.ideas, idea] })),

  // Borrar un elemento de la coleccion
  on(eliminarIdea, (estado, { id }) => ({ ...estado, ideas: estado.ideas.filter((i) => i.id !== id) })),

  // Voto a favor: solo cambia el contador de la idea indicada
  on(votarFavor, (estado, { id }) => ({
    ...estado,
    ideas: estado.ideas.map((i) => (i.id === id ? { ...i, votosFavor: i.votosFavor + 1 } : i)),
  })),

  // Voto en contra
  on(votarContra, (estado, { id }) => ({
    ...estado,
    ideas: estado.ideas.map((i) => (i.id === id ? { ...i, votosContra: i.votosContra + 1 } : i)),
  })),

  // Carga desde el API: conserva los votos que ya tenia cada idea
  on(cargarIdeas, (estado, { ideas }) => ({
    ...estado,
    ideas: ideas.map((nueva) => {
      const previa = estado.ideas.find((i) => i.id === nueva.id);
      return previa ? { ...nueva, votosFavor: previa.votosFavor, votosContra: previa.votosContra } : nueva;
    }),
  })),
);
