# SH · Portafolio profesional (Angular)

Portafolio de **Sharon Huaca**, desarrolladora en formación (Tecnología en Desarrollo de Software y Dispositivos Móviles). Construido con **Angular**, **TypeScript** y **Bootstrap** como proyecto del curso *Desarrollo de páginas con Angular* de la Universidad Austral (Coursera).

> **Estado del proyecto:** Entregas 1 a 4 · Módulos 1, 2, 3 y 4 completados.

## Cómo ejecutarlo

Requiere Node.js y npm.

```bash
npm install
ng serve
```

Luego abre `http://localhost:4200`.

**API (Módulo 3):** en otra terminal.

```bash
cd api
npm install
npm start
```

La API queda en `http://localhost:3000`.


## Evidencias del Módulo 1

| # | Requisito | Dónde verlo |
|---|---|---|
| 1 | Paquete npm de Bootstrap instalado | `package.json` → dependencia `bootstrap` |
| 2 | CSS de Bootstrap importado en los estilos globales | `src/styles.scss` → `@use "bootstrap/scss/bootstrap";` |
| 3 | Componente que usa estilos de Bootstrap | `src/app/shared/navbar/navbar.html` y `src/app/secciones/bitacora/bitacora.html` (`row`, `col-lg-7`, `list-group`, `form-control`, `btn btn-primary`) |
| 4 | Sintaxis `{{ }}` con datos de variables TypeScript | `secciones/portada/portada.html` → `{{ descripcion }}`; `shared/idea-item/idea-item.html` → `{{ idea.titulo }}` |
| 5 | Componente contenedor de un listado de objetos | `secciones/bitacora/bitacora.ts` → `ideas: Idea[]` |
| 6 | `UL` con `LI` y directiva `ngFor` | `secciones/bitacora/bitacora.html` → `<li *ngFor="let idea of ideas">` |
| 7 | Uso de `@HostBinding` | `shared/idea-item/idea-item.ts` y `shared/proyecto-card/proyecto-card.ts` |
| 8 | Formulario HTML con variables de plantilla `#` | `bitacora.html` → `#titulo` y `#descripcion` |
| 9 | Botón submit que invoca una función de TypeScript | `bitacora.html` → `(click)="agregar($event, titulo, descripcion)"` |
| 10 | Función que agrega al array y la interfaz se actualiza | `bitacora.ts` → `agregar()` con `this.ideas.push(...)` |

## Evidencias del Módulo 2

| # | Requisito | Dónde verlo |
|---|---|---|
| 1 | `EventEmitter` decorado con `@Output` | `src/app/muro/idea-form/idea-form.ts` → `@Output() ideaCreada` |
| 2 | `module.ts` con rutas: un `redirect` y un `component` | `src/app/muro/muro.module.ts` → `rutas` |
| 3 | `router-outlet` como enrutador raíz | `src/app/app.html` (en Angular 22 el componente raíz se llama `app`, equivale a `app.component.html`) |
| 4 | `FormBuilder` en el constructor, `FormGroup` con 2 o más controles | `idea-form.ts` → `constructor(private fb: FormBuilder)` |
| 5 | Controles enlazados a `input type="text"` | `idea-form.html` → `formControlName` |
| 6 | Componente padre que contiene al hijo con formulario y recibe su evento | `muro/muro-page/muro-page.html` → `(ideaCreada)="agregar($event)"` |
| 7 | Validación personalizada y parametrizable, además de `required` | `src/app/validators/min-palabras.ts` → `minPalabras(3)` usado en `idea-form.ts` |
| 8 | `ngIf` y `hasError` para mostrar errores | `idea-form.html` |
| 9 | Reducer con 2 acciones para agregar y borrar en una colección | `src/app/state/ideas.reducer.ts` → `agregarIdea`, `eliminarIdea` |
| 10 | Voto a favor y en contra con contador propio por elemento, con Redux | `ideas.reducer.ts` → `votarFavor`, `votarContra`; `muro-page.html` |

La librería de Redux para Angular es **NgRx** (`@ngrx/store`).

## Evidencias del Módulo 3

| # | Requisito | Dónde verlo |
|---|---|---|
| 1 | Guard que verifica con un servicio si hay usuario logueado | `src/app/core/auth.guard.ts` y `core/auth.service.ts` |
| 2 | Componente protegido por un Guard en su ruta | `src/app/app.routes.ts` → `{ path: 'panel', canActivate: [authGuard] }` |
| 3 | Valor inyectado con un `InjectionToken` propio | `core/tokens.ts` (`API_URL`) y `app.config.ts` |
| 4 | `useClass` | `app.config.ts` → `{ provide: Notificador, useClass: NotificadorConsola }` |
| 5 | `useExisting` con clases compatibles (Y hereda de X) | `app.config.ts` → `{ provide: RegistroActividad, useExisting: RegistroDetallado }`; `core/registro.ts` |
| 6 | API Express con array en memoria: `GET` devuelve el array, `POST` recibe JSON | `api/server.js` |
| 7 | Servicio de Angular que se comunica con la API usando Http | `core/ideas-api.service.ts` |
| 8 | Al responder la API con éxito, el servicio notifica a Redux con una Action | `ideas-api.service.ts` → `tap(... this.store.dispatch(agregarIdea(...)))` |
| 9 | Base de datos Dexie con una entidad, inyectada en un servicio | `core/db.ts` (`PortafolioDB`), inyectada en `ideas-api.service.ts` y `pages/panel/panel.ts` |
| 10 | Al agregar con éxito en la API, se agrega también en Dexie, de forma asíncrona | `ideas-api.service.ts` → `switchMap(... this.db.ideas.put(...))` |

> El acceso es una **demostración**: no hay contraseñas ni servidor de usuarios, solo sirve para mostrar el funcionamiento del Guard.

## Evidencias del Módulo 4

| # | Requisito | Dónde verlo |
|---|---|---|
| 1 | Paquetes de Mapbox instalados | `package.json` → `ngx-mapbox-gl` y `mapbox-gl` (se verifica con `npm ls ngx-mapbox-gl`) |
| 2 | Marker que al hacer clic muestra un popover | `src/app/secciones/mapa/mapa.html` → `mgl-marker` y `mgl-popup` |
| 3 | Componente con una animación al cambiar una propiedad | `shared/tracking-contadores/tracking-contadores.ts` → `trigger('pulso')` con `:increment` |
| 4 | Directiva personalizada para registrar clics | `src/app/shared/directivas/trackear-click.directive.ts` |
| 5 | La directiva recibe `ElementRef` por inyección y se suscribe a `click` | misma directiva → `constructor(private elemento: ElementRef)` y `fromEvent(..., 'click')` |
| 6 | La directiva se usa en plantillas y lee "tracking tags" | `navbar.html`, `portada.html`, `proyecto-card.html`, `footer.html` → `appTrackearClick data-trackear-tag="..."` |
| 7 | Redux cuenta los tags y los contadores se ven en pantalla, de forma reactiva | `state/tracking.reducer.ts`; `tracking-contadores.html` (pie de página y panel) |
| 8 | Spec con Jasmine que prueba todos los reducers | `state/ideas.reducer.spec.ts` y `state/tracking.reducer.spec.ts` |
| 9 | Cypress instalado y al menos 3 tests propios | `cypress/e2e/portafolio.cy.ts` (5 tests) y `cypress.config.ts` |
| 10 | Integración con CircleCI | `.circleci/config.yml` |

**Notas de versión:** `ngx-mapbox-gl` 14 trabaja con `mapbox-gl` 3, que ya incluye sus propios tipos; por eso no se instala `@types/mapbox-gl@0.49.0`, que corresponde a versiones antiguas. El mapa necesita un token público de Mapbox (se pega en `mapa.ts`). Las pruebas unitarias usan Karma con Jasmine, que Angular 22 sigue soportando.

> **Nota de versión:** la consigna del Módulo 1 pide `ngFor`. Angular 22 todavía lo soporta, aunque lo marca como deprecado a favor del bloque `@for`. En las demás secciones uso la sintaxis moderna `@for`, por lo que se pueden comparar ambas.

## Estructura principal

```text
src/app/
├── app.ts / app.html / app.config.ts / app.routes.ts
├── models/        # interfaces de TypeScript
├── shared/        # navbar, footer y componentes reutilizables
├── secciones/     # portada, sobre-mi, proyectos, servicios, bitacora, mapa
├── pages/         # inicio, acceso y panel
├── muro/          # NgModule con rutas, formulario reactivo y NgRx
├── core/          # guard, servicios, tokens, Dexie
├── state/         # actions, reducers, selectors y pruebas (NgRx)
└── validators/    # validaciones personalizadas
api/               # API Express
cypress/           # pruebas end-to-end
.circleci/         # integracion continua
```

## Lo que aprendí en este módulo

> En este módulo integré mapas interactivos con Mapbox (ngx-mapbox-gl) incluyendo marcadores y popovers dinámicos, animaciones reactivas en Angular (trigger, transition, :increment) y una directiva personalizada basada en ElementRef y fromEvent para capturar eventos de clic y rastrear etiquetas (data-trackear-tag) en tiempo real mediante Redux. También implementé pruebas unitarias con Jasmine para validar los reducers como funciones puras, pruebas E2E con Cypress y un flujo de integración continua con CircleCI.

## Hoja de ruta por módulos

1. **Módulo 1:** componentes, plantillas, Bootstrap, vinculación de datos, `ngFor`, `@HostBinding`, variables de plantilla y TypeScript.
2. **Módulo 2:** arquitectura por componentes con `@Output` y `EventEmitter`, rutas definidas en un módulo con `redirect`, formularios reactivos con validaciones (incluida una personalizada y parametrizable) y estado global con Redux (NgRx), con votos por elemento.
3. **Módulo 3:** rutas protegidas con Guards, inyección de dependencias (`InjectionToken`, `useClass`, `useExisting`), API simple con Express, consumo con `HttpClient`, notificación a Redux y base de datos local con Dexie.
4. **Módulo 4:** mapas con `ngx-mapbox-gl`, animaciones, directiva personalizada de seguimiento de clics con Redux, pruebas unitarias con Jasmine, pruebas end-to-end con Cypress, integración con CircleCI y trabajo final del curso.
