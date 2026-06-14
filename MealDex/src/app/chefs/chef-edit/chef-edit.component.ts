import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Chef } from '../../core/models/chef.model';
import { ChefsService } from '../chefs.service';

@Component({
  selector: 'app-chef-edit',
  templateUrl: './chef-edit.component.html',
  styleUrls: ['./chef-edit.component.css']
})
export class ChefEditComponent implements OnInit {
  chef: Chef | null = null;

  constructor(
    private route: ActivatedRoute,
    private chefsService: ChefsService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const chefId = this.route.snapshot.paramMap.get('id');
    if (chefId) {
      this.chefsService.getChefById(chefId).subscribe(chef => this.chef = chef);
    }
  }

  onChefSaved(chef: Chef | Omit<Chef, 'id'>): void {
    this.chefsService.editChef(chef as Chef).subscribe(updatedChef => {
      this.router.navigate(['/chef', updatedChef.id]);
    });
  }

  onChefCanceled(): void {
    this.router.navigate(['/chefs']);
  }
}
