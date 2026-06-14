import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Chef } from '../../core/models/chef.model';
import { ChefsService } from '../chefs.service';

@Component({
  selector: 'app-chef-add',
  templateUrl: './chef-add.component.html',
  styleUrls: ['./chef-add.component.css']
})
export class ChefAddComponent {
  constructor(private chefsService: ChefsService, private router: Router) { }

  onChefSaved(chef: Chef | Omit<Chef, 'id'>): void {
    const chefToAdd = { ...chef } as Omit<Chef, 'id'>;
    delete (chefToAdd as Partial<Chef>).id;

    this.chefsService.addChef(chefToAdd).subscribe(savedChef => {
      this.router.navigate(['/chef', savedChef.id]);
    });
  }

  onChefCanceled(): void {
    this.router.navigate(['/chefs']);
  }
}
