import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MuroPage } from './muro-page/muro-page';
import { IdeaForm } from './idea-form/idea-form';

// Configuracion de rutas del modulo
const rutas: Routes = [
  // Un path con redirect...
  { path: '', redirectTo: 'ideas', pathMatch: 'full' },
  // ...y otro path que indica un componente
  { path: 'ideas', component: MuroPage },
];

@NgModule({
  declarations: [MuroPage, IdeaForm],
  imports: [CommonModule, ReactiveFormsModule, RouterModule.forChild(rutas)],
})
export class MuroModule {}
