import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Validacion PERSONALIZADA y PARAMETRIZABLE:
// minPalabras(3) exige 3 palabras como minimo; minPalabras(5) exigiria 5, etc.
export function minPalabras(minimo: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const texto = String(control.value ?? '').trim();

    // Si esta vacio, de eso se encarga Validators.required
    if (texto === '') {
      return null;
    }

    const actual = texto.split(/\s+/).length;
    return actual >= minimo ? null : { minPalabras: { requerido: minimo, actual } };
  };
}
