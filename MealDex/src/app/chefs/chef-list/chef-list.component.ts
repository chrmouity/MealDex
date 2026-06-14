import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map } from 'rxjs';
import { Chef } from '../../core/models/chef.model';
import { ChefsService } from '../chefs.service';

interface ChefsStats {
  total: number;
  averageExperience: number;
  mostExperienced?: Chef;
}

@Component({
  selector: 'app-chef-list',
  templateUrl: './chef-list.component.html',
  styleUrls: ['./chef-list.component.css']
})
export class ChefListComponent implements OnInit {
  chefs$: Observable<Chef[]> = new Observable<Chef[]>();
  specialities$: Observable<string[]> = new Observable<string[]>();
  stats$: Observable<ChefsStats> = new Observable<ChefsStats>();

  recherche = '';
  specialite = '';
  triExperience: 'asc' | 'desc' = 'desc';

  constructor(private chefsService: ChefsService, private router: Router) { }

  ngOnInit(): void {
    this.chefs$ = this.chefsService.getChefs();
    this.specialities$ = this.chefsService.getSpecialities();
    this.stats$ = this.chefs$.pipe(
      map(chefs => {
        const total = chefs.length;
        const averageExperience = total
          ? chefs.reduce((sum, chef) => sum + Number(chef.experienceYears || 0), 0) / total
          : 0;
        const mostExperienced = chefs.reduce<Chef | undefined>((best, chef) => {
          if (!best || Number(chef.experienceYears) > Number(best.experienceYears)) {
            return chef;
          }
          return best;
        }, undefined);

        return { total, averageExperience, mostExperienced };
      })
    );
  }

  chefsTries(chefs: Chef[]): Chef[] {
    return [...chefs].sort((a, b) => {
      const difference = Number(a.experienceYears || 0) - Number(b.experienceYears || 0);
      return this.triExperience === 'asc' ? difference : -difference;
    });
  }

  goToChefDetail(id: string): void {
    this.router.navigate(['/chef', id]);
  }
}
