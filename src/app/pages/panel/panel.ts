import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { liveQuery } from 'dexie';
import { Observable, from } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { IdeaGuardada, PortafolioDB } from '../../core/db';
import { TrackingContadores } from '../../shared/tracking-contadores/tracking-contadores';

@Component({
  selector: 'app-panel',
  imports: [AsyncPipe, NgFor, NgIf, TrackingContadores],
  templateUrl: './panel.html',
  styleUrl: './panel.scss',
})
export class Panel {
  usuario$: Observable<string | null>;
  ideasGuardadas$: Observable<IdeaGuardada[]>;

  constructor(
    private auth: AuthService,
    private db: PortafolioDB,
  ) {
    this.usuario$ = this.auth.usuario$;
    // liveQuery: la lista se actualiza sola cuando cambia la base de datos Dexie
    this.ideasGuardadas$ = from(liveQuery(() => this.db.ideas.toArray()));
  }
}
