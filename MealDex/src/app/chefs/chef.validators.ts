import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function experienceValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = control.value;
    if (valeur === null || valeur === undefined || valeur === '') {
      return null;
    }

    const experience = Number(valeur);
    return Number.isFinite(experience) && experience >= 0 && experience <= 50
      ? null
      : { experienceInvalide: true };
  };
}
