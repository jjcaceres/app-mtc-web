import { AbstractControl, ValidationErrors } from '@angular/forms';

export function soloNumerosValidator(control: AbstractControl): ValidationErrors | null {
  const valor = control.value as string;
  if (!valor) return null;
  return /^\d+$/.test(valor) ? null : { soloNumeros: true };
}
