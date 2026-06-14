import { Pipe, PipeTransform } from '@angular/core';
import { Chef } from '../../core/models/chef.model';

@Pipe({
  name: 'filtreChefs'
})
export class FiltreChefsPipe implements PipeTransform {
  transform(chefs: Chef[] | null, recherche: string = '', specialite: string = ''): Chef[] {
    if (!chefs) {
      return [];
    }

    const terme = recherche.trim().toLowerCase();

    return chefs.filter(chef => {
      const correspondNom = !terme || chef.fullName.toLowerCase().includes(terme);
      const correspondSpecialite = !specialite || chef.speciality === specialite;
      return correspondNom && correspondSpecialite;
    });
  }
}
