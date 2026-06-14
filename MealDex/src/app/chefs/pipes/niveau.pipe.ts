import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'niveau'
})
export class NiveauPipe implements PipeTransform {
  transform(experienceYears: number | string | null | undefined): string {
    const experience = Number(experienceYears ?? 0);

    if (experience < 3) {
      return 'Débutant';
    }

    if (experience <= 10) {
      return 'Confirmé';
    }

    return 'Expert';
  }
}
