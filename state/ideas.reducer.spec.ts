import { Action } from '@ngrx/store';
import { IdeaVotable } from '../models/idea-votable';
import { agregarIdea, cargarIdeas, eliminarIdea, votarContra, votarFavor } from './ideas.actions';
import { estadoInicial, IdeasState, ideasReducer } from './ideas.reducer';

describe('ideasReducer', () => {
  const idea = (id: number): IdeaVotable => ({ id, titulo: 'Idea ' + id, descripcion: 'Texto', votosFavor: 0, votosContra: 0 });
  const base: IdeasState = { ideas: [idea(1), idea(2)] };

  it('devuelve el estado inicial ante una accion desconocida', () => {
    const resultado = ideasReducer(undefined, { type: 'desconocida' } as Action);
    expect(resultado).toBe(estadoInicial);
  });

  it('agrega una idea sin modificar el estado original', () => {
    const copia = JSON.parse(JSON.stringify(base));
    const resultado = ideasReducer(base, agregarIdea({ idea: idea(3) }));

    expect(resultado.ideas.length).toBe(3);
    expect(resultado.ideas[2].id).toBe(3);
    expect(base).toEqual(copia);
  });

  it('elimina solo la idea indicada', () => {
    const resultado = ideasReducer(base, eliminarIdea({ id: 1 }));
    expect(resultado.ideas.map((i) => i.id)).toEqual([2]);
  });

  it('suma un voto a favor solo a la idea indicada', () => {
    const resultado = ideasReducer(base, votarFavor({ id: 2 }));
    expect(resultado.ideas[1].votosFavor).toBe(1);
    expect(resultado.ideas[0].votosFavor).toBe(0);
  });

  it('suma un voto en contra solo a la idea indicada', () => {
    const resultado = ideasReducer(base, votarContra({ id: 1 }));
    expect(resultado.ideas[0].votosContra).toBe(1);
    expect(resultado.ideas[1].votosContra).toBe(0);
  });

  it('al cargar ideas conserva los votos que ya existian', () => {
    const conVotos = ideasReducer(base, votarFavor({ id: 1 }));
    const resultado = ideasReducer(conVotos, cargarIdeas({ ideas: [idea(1), idea(5)] }));

    expect(resultado.ideas.map((i) => i.id)).toEqual([1, 5]);
    expect(resultado.ideas[0].votosFavor).toBe(1);
  });
});
