import { Component, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { IdeasApiService } from '../../core/ideas-api.service';
import { IdeaVotable, NuevaIdea } from '../../models/idea-votable';
import { eliminarIdea, votarContra, votarFavor } from '../../state/ideas.actions';
import { selectIdeas } from '../../state/ideas.selectors';

@Component({
  selector: 'app-muro-page',
  standalone: false, // se declara en MuroModule
  templateUrl: './muro-page.html',
  styleUrl: './muro-page.scss',
})
export class MuroPage {
  ideas$: Observable<IdeaVotable[]>;
  mensaje = signal('');

  constructor(
    private store: Store,
    private api: IdeasApiService,
  ) {
    this.ideas$ = this.store.select(selectIdeas);

    // Al abrir el muro se piden las ideas al API
    this.api.cargar().subscribe({
      error: () => this.mensaje.set('No pude cargar las ideas del servidor ni de este navegador.'),
    });
  }

  // Recibe el evento (ideaCreada) del componente hijo y lo envia al API
  agregar(nueva: NuevaIdea): void {
    this.mensaje.set('');
    this.api.agregar(nueva).subscribe({
      next: () => this.mensaje.set('Idea guardada en el servidor y en Dexie.'),
      error: () => this.mensaje.set('El servidor no responde. Inicia la API con "npm start" dentro de la carpeta api.'),
    });
  }

  eliminar(id: number): void {
    this.store.dispatch(eliminarIdea({ id }));
  }

  votarFavor(id: number): void {
    this.store.dispatch(votarFavor({ id }));
  }

  votarContra(id: number): void {
    this.store.dispatch(votarContra({ id }));
  }

  porId(_indice: number, idea: IdeaVotable): number {
    return idea.id;
  }
}
