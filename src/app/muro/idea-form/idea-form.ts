import { Component, EventEmitter, Output } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NuevaIdea } from '../../models/idea-votable';
import { minPalabras } from '../../validators/min-palabras';

@Component({
  selector: 'app-idea-form',
  standalone: false, // este componente se declara en MuroModule
  templateUrl: './idea-form.html',
  styleUrl: './idea-form.scss',
})
export class IdeaForm {
  // EventEmitter decorado con @Output: avisa al componente padre
  @Output() ideaCreada = new EventEmitter<NuevaIdea>();

  formulario: FormGroup;

  // El FormBuilder configura el FormGroup con 2 controles
  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group({
      titulo: ['', [Validators.required, minPalabras(3)]],
      descripcion: ['', [Validators.required, Validators.maxLength(140)]],
    });
  }

  get titulo(): AbstractControl {
    return this.formulario.controls['titulo'];
  }

  get descripcion(): AbstractControl {
    return this.formulario.controls['descripcion'];
  }

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.ideaCreada.emit({
      titulo: String(this.titulo.value).trim(),
      descripcion: String(this.descripcion.value).trim(),
    });
    this.formulario.reset();
  }
}
