import { Directive, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription, fromEvent } from 'rxjs';
import { RegistroActividad } from '../../core/registro';
import { registrarTags } from '../../state/tracking.actions';

// Uso en una plantilla:  <a appTrackearClick data-trackear-tag="navbar, proyectos">
@Directive({
  selector: '[appTrackearClick]',
})
export class TrackearClick implements OnInit, OnDestroy {
  private suscripcion?: Subscription;

  // Inyeccion de dependencias: la referencia al elemento del DOM (ElementRef)
  constructor(
    private elemento: ElementRef<HTMLElement>,
    private store: Store,
    private registro: RegistroActividad,
  ) {}

  ngOnInit(): void {
    this.registro.registrar('Ciclo de vida: directiva de tracking creada');

    // Se suscribe a los eventos "click" del DOM
    this.suscripcion = fromEvent(this.elemento.nativeElement, 'click').subscribe(() => {
      // Lee los "tracking tags" del elemento: "navbar, proyectos" -> ['navbar', 'proyectos']
      const crudo = this.elemento.nativeElement.getAttribute('data-trackear-tag') ?? '';
      const tags = crudo
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);

      if (tags.length > 0) {
        this.store.dispatch(registrarTags({ tags }));
        this.registro.registrar('Clic registrado: ' + tags.join(', '));
      }
    });
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
    this.registro.registrar('Ciclo de vida: directiva de tracking destruida');
  }
}
