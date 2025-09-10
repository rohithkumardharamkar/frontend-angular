import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { take } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { UsersService } from '../../../../services/users.service';
import * as UserActions from '../../../../store/user.action';
@Component({
  selector: 'app-adding-ngo',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-ngo.component.html',
  styleUrls: ['./add-ngo.component.css']
})
export class AddingNgoComponent implements OnInit {
  ngoForm: FormGroup;
  user_data: any;
  isSubmitting = false;
  serverError = '';
  serverDown = false; 

  // Stats
  totalNgos = 0;
  totalBeneficiaries = 0;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private store: Store<any>,
    private http: HttpClient,
    private usersService: UsersService
  ) {
    this.ngoForm = this.fb.group({
      ngo_name: ['', [
        Validators.required,
        Validators.maxLength(100),
        Validators.pattern(/^[A-Za-z ]+$/)
      ]],
      ngo_mission: ['', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(1000)
      ]],
      ngo_location: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Get user data from store
    this.store.select('user').pipe(take(1)).subscribe(data => {
      this.user_data = data;
    });

    // Fetch stats from the API
    this.fetchStats();
  }

  private fetchStats(): void {
    const apiUrl = 'http://127.0.0.1:5000/ngos/stats';

    this.http.get(apiUrl).subscribe({
      next: (res: any) => {
        console.log(res);
        
        this.totalNgos = res[0].total_ngos || 0;
        this.totalBeneficiaries = res[0].total_donors || 0;
      },
      error: (err) => {
        console.warn('Failed to fetch NGO stats:', err);
      }
    });
  }

  onSubmit(): void {
    this.serverError = '';
    this.serverDown = false;

    if (this.ngoForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    if (!this.user_data?.user_id) {
      this.router.navigate(['/auth/register']);
      return;
    }

    this.isSubmitting = true;

    const trimmedName = this.ngoForm.get('ngo_name')?.value.trim();

    const formData = new FormData();
    formData.append('ngo_name', trimmedName);
    formData.append('ngo_mission', this.ngoForm.get('ngo_mission')?.value);
    formData.append('ngo_location', this.ngoForm.get('ngo_location')?.value);
    formData.append('user_id', this.user_data.user_id);

    this.http.post('http://127.0.0.1:5000/ngos', formData).subscribe({
      next: () => {
        this.usersService.changeUserRole(this.user_data.user_id).subscribe({
          next: () => {
            console.log('data');
            
            this.isSubmitting = false;
                this.store.dispatch(UserActions.updateUserRole({ role: 'ngo_admin' }));
            this.router.navigate(['/ngos']);
          },
          error: () => {
            this.isSubmitting = false;
            this.serverError = 'NGO registered, but role update failed.';
          }
        });
      },
      error: (error) => {
        console.log(error);
        
        this.isSubmitting = false;
        if (error.status === 0) {
          this.serverDown = true;
        } else if (error.status === 409) {
          this.serverError = 'An NGO with this name already exists.';
        } else {
          this.serverError = 'Failed to register NGO. Please try again.';
        }
      }
    });
  }

  private markFormGroupTouched(): void {
    Object.values(this.ngoForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.ngoForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.ngoForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) {
        return `${this.getFieldLabel(fieldName)} is required.`;
      }
      if (field.errors['minlength']) {
        return `${this.getFieldLabel(fieldName)} must be at least ${field.errors['minlength'].requiredLength} characters.`;
      }
      if (field.errors['maxlength']) {
        return `${this.getFieldLabel(fieldName)} must be no more than ${field.errors['maxlength'].requiredLength} characters.`;
      }
      if (field.errors['pattern']) {
        return `${this.getFieldLabel(fieldName)} can only contain alphabets and spaces.`;
      }
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      'ngo_name': 'Organization Name',
      'ngo_mission': 'Mission Statement',
      'ngo_location': 'Location'
    };
    return labels[fieldName] || fieldName;
  }
}
