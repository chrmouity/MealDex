import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Chef } from '../../core/models/chef.model';
import { ChefsService } from '../chefs.service';
import { experienceValidator } from '../chef.validators';

@Component({
  selector: 'app-chef-form',
  templateUrl: './chef-form.component.html',
  styleUrls: ['./chef-form.component.css']
})
export class ChefFormComponent implements OnInit, OnChanges {
  @Input() chef: Chef | null = null;
  @Output() saved = new EventEmitter<Chef | Omit<Chef, 'id'>>();
  @Output() canceled = new EventEmitter<void>();

  specialities: string[] = [];

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    photo: ['', Validators.required],
    speciality: ['', Validators.required],
    experienceYears: [0, [Validators.required, experienceValidator()]],
    bio: [''],
    signatureDish: ['']
  });

  constructor(private fb: FormBuilder, private chefsService: ChefsService) { }

  get isEditMode(): boolean {
    return this.chef !== null;
  }

  ngOnInit(): void {
    this.chefsService.getSpecialities().subscribe(specialities => this.specialities = specialities);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['chef']) {
      if (this.chef) {
        this.form.patchValue(this.chef);
      } else {
        this.form.reset({
          fullName: '',
          photo: '',
          speciality: '',
          experienceYears: 0,
          bio: '',
          signatureDish: ''
        });
      }
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.value;
    const chefToSave = {
      ...(this.chef?.id ? { id: this.chef.id } : {}),
      fullName: v.fullName!,
      photo: v.photo!,
      speciality: v.speciality!,
      experienceYears: Number(v.experienceYears),
      bio: v.bio || '',
      signatureDish: v.signatureDish || ''
    };

    this.saved.emit(chefToSave as Chef | Omit<Chef, 'id'>);
  }
}
