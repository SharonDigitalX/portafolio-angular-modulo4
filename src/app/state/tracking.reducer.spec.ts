import { Action } from '@ngrx/store';
import { registrarTags } from './tracking.actions';
import { estadoInicialTracking, trackingReducer } from './tracking.reducer';

describe('trackingReducer', () => {
  it('devuelve el estado inicial ante una accion desconocida', () => {
    const resultado = trackingReducer(undefined, { type: 'desconocida' } as Action);
    expect(resultado).toBe(estadoInicialTracking);
  });

  it('cuenta cada tag y el total de clics', () => {
    const resultado = trackingReducer(estadoInicialTracking, registrarTags({ tags: ['navbar', 'muro'] }));

    expect(resultado.contadores['navbar']).toBe(1);
    expect(resultado.contadores['muro']).toBe(1);
    expect(resultado.total).toBe(1);
  });

  it('acumula los contadores de clics repetidos', () => {
    const primero = trackingReducer(estadoInicialTracking, registrarTags({ tags: ['portada'] }));
    const segundo = trackingReducer(primero, registrarTags({ tags: ['portada', 'cta'] }));

    expect(segundo.contadores['portada']).toBe(2);
    expect(segundo.contadores['cta']).toBe(1);
    expect(segundo.total).toBe(2);
  });

  it('no modifica el estado original', () => {
    const copia = JSON.parse(JSON.stringify(estadoInicialTracking));
    trackingReducer(estadoInicialTracking, registrarTags({ tags: ['x'] }));
    expect(estadoInicialTracking).toEqual(copia);
  });
});
