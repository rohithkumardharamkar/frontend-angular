import { Component } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { UsersprofileComponent } from "../../../users/pages/user-profile/user-profile.component";

@Component({
  selector: 'app-ngo-settings',
  templateUrl: './profilesection.component.html',
  styleUrls: ['./profilesection.component.css'],
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    ReactiveFormsModule,
    UsersprofileComponent
  ]
})
export class NgoSettingsComponent {
  ngoId: string | null = localStorage.getItem('ngo_id');
  userId: string | null = localStorage.getItem('user_id');

  showModal = false;
  showPasswordForm = false;

  passwordForm!: FormGroup;

  isSubmitting = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  showNewPassword = false;
  showConfirmPassword = false;

  constructor(
    private http: HttpClient,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.passwordForm = this.fb.group(
      {
        new_password: ['', [Validators.required, Validators.minLength(8)]],
        confirm_password: ['', [Validators.required]],
      },
      { validators: this.passwordsMatchValidator }
    );
  }

 
  passwordsMatchValidator(form: FormGroup): ValidationErrors | null {
    const newPassword = form.get('new_password')?.value;
    const confirmPassword = form.get('confirm_password')?.value;
    return newPassword === confirmPassword ? null : { passwordMismatch: true };
  }

 
  togglePasswordVisibility(field: string): void {
    if (field === 'new') {
      this.showNewPassword = !this.showNewPassword;
    }
    if (field === 'confirm') {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

 
  openPasswordModal(): void {
    this.showPasswordForm = true;
    this.successMessage = null;
    this.errorMessage = null;
  }


  closePasswordModal(): void {
    this.showPasswordForm = false;
    this.passwordForm.reset();
  }


  submitPassword(): void {
    if (!this.userId) {
      this.errorMessage = 'User ID not found.';
      return;
    }

    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.successMessage = null;
    this.errorMessage = null;

    const params = new HttpParams().set('user_id', this.userId);
    const payload = {
      user_password: this.passwordForm.get('new_password')?.value
    };

    this.http.patch(`http://localhost:5000/users`, payload, { params }).subscribe({
      next: () => {
        this.successMessage = 'Password updated successfully.';
        this.isSubmitting = false;
        this.passwordForm.reset();
        this.showPasswordForm = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = err?.error?.message || 'Failed to update password.';
        this.isSubmitting = false;
      }
    });
  }

 
  openModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

 
  confirmDelete(): void {
    if (!this.ngoId) {
      alert('NGO ID not found.');
      return;
    }

    this.http.patch('http://127.0.0.1:5000/ngos', { ngo_id: this.ngoId }).subscribe({
      next: () => {
        this.closeModal();
        localStorage.clear();
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error(error);
        alert('Failed to delete NGO account.');
      }
    });
  }

 
  openClick(): void {
    this.router.navigate(['/ngos/ngoprofile']);
  }
}
