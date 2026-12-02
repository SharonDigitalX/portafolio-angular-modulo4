import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { animate, style, transition, trigger } from '@angular/animations';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectContadores, selectTotalClics } from '../../state/tracking.selectors';

@Component({
  selector: 'app-tracking-contadores',
  imports: [AsyncPipe, NgFor, NgIf],
  templateUrl: './tracking-contadores.html',
  styleUrl: './tracking-contadores.scss',
  // Animacion: se dispara cada vez que el numero AUMENTA
  animations: [
    trigger('pulso', [
      transition(':increment', [
        style({ transform: 'scale(1.5)', color: '#e349ff' }),
        animate('350ms ease-out', style({ transform: 'scale(1)', color: '*' })),
      ]),
    ]),
  ],
})
export class TrackingContadores {
  total$: Observable<number>;
  contadores$: Observable<{ tag: string; cantidad: number }[]>;

  constructor(private store: Store) {
    this.total$ = this.store.select(selectTotalClics);
    this.contadores$ = this.store.select(selectContadores);
  }
}
