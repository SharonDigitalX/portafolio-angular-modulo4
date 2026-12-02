import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, catchError, from, map, switchMap, tap } from 'rxjs';
import { IdeaVotable, NuevaIdea } from '../models/idea-votable';
import { agregarIdea, cargarIdeas } from '../state/ideas.actions';
import { API_URL } from './tokens';
import { Notificador } from './notificador';
import { RegistroActividad } from './registro';
import { PortafolioDB } from './db';

// Lo que devuelve el API
interface IdeaApi {
  id: number;
  titulo: string;
  descripcion: string;
}

const conVotos = (idea: IdeaApi): IdeaVotable => ({ ...idea, votosFavor: 0, votosContra: 0 });

@Injectable({ providedIn: 'root' })
export class IdeasApiService {
  constructor(
    private http: HttpClient,
    private store: Store,
    private db: PortafolioDB, // Dexie inyectada
    @Inject(API_URL) private apiUrl: string, // valor inyectado con un InjectionToken propio
    private notificador: Notificador, // useClass
    private registro: RegistroActividad, // useExisting
  ) {}

  // GET: trae las ideas del API y las manda al estado (Redux)
  cargar(): Observable<IdeaVotable[]> {
    this.registro.registrar('GET /ideas');

    return this.http.get<IdeaApi[]>(`${this.apiUrl}/ideas`).pipe(
      map((lista) => lista.map(conVotos)),
      tap((ideas) => {
        this.store.dispatch(cargarIdeas({ ideas }));
        // Copia local para poder trabajar sin conexion
        this.db.ideas.bulkPut(ideas.map(({ id, titulo, descripcion }) => ({ id, titulo, descripcion }))).catch(() => undefined);
      }),
      // Si el API no responde, se usan las ideas guardadas en Dexie
      catchError(() => {
        this.notificador.avisar('El servidor no responde: se usan las ideas guardadas en este navegador.');
        return from(this.db.ideas.toArray()).pipe(
          map((lista) => lista.map(conVotos)),
          tap((ideas) => {
            if (ideas.length > 0) {
              this.store.dispatch(cargarIdeas({ ideas }));
            }
          }),
        );
      }),
    );
  }

  // POST: agrega una idea en el API (asincrono)
  agregar(nueva: NuevaIdea): Observable<IdeaVotable> {
    this.registro.registrar('POST /ideas');

    return this.http.post<IdeaApi>(`${this.apiUrl}/ideas`, nueva).pipe(
      map(conVotos),
      // El API respondio bien: se NOTIFICA A REDUX con una Action
      tap((idea) => {
        this.store.dispatch(agregarIdea({ idea }));
        this.notificador.avisar(`Idea "${idea.titulo}" guardada en el servidor.`);
      }),
      // ...y tambien se agrega, de forma asincrona, en Dexie
      switchMap((idea) =>
        from(this.db.ideas.put({ id: idea.id, titulo: idea.titulo, descripcion: idea.descripcion })).pipe(
          map(() => idea),
        ),
      ),
    );
  }
}
