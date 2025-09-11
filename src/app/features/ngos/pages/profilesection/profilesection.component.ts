import { Component, signal, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  ValidationErrors
} from '@angular/forms';
import { UsersprofileComponent } from '../../../users/pages/user-profile/user-profile.component';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-ngo-settings',
  templateUrl: './profilesection.component.html',
  styleUrls: ['./profilesection.component.css'],
  standalone: true,
  imports: [RouterModule, CommonModule, ReactiveFormsModule, UsersprofileComponent]
})
export class NgoSettingsComponent {
  private http = inject(HttpClient);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  ngoId: string | null = localStorage.getItem('ngo_id');
  userId: string | null = localStorage.getItem('user_id');

  passwordForm!: FormGroup;
  isSubmitting = signal(false);
  successMessage = signal<string | null>(null);
  errorMessage = signal<string | null>(null);

  showNewPassword = signal(false);
  showConfirmPassword = signal(false);

  constructor() {
    this.passwordForm = this.fb.group(
      {
        new_password: ['', [Validators.required, Validators.minLength(8)]],
        confirm_password: ['', [Validators.required]]
      },
      { validators: this.passwordsMatchValidator }
    );
  }

  passwordsMatchValidator(form: FormGroup): ValidationErrors | null {
    const newPassword = form.get('new_password')?.value;
    const confirmPassword = form.get('confirm_password')?.value;
    return newPassword === confirmPassword ? null : { passwordMismatch: true };
  }

  togglePasswordVisibility(field: 'new' | 'confirm'): void {
    if (field === 'new') {
      this.showNewPassword.set(!this.showNewPassword());
    } else {
      this.showConfirmPassword.set(!this.showConfirmPassword());
    }
  }

  submitPassword(): void {
    if (!this.userId) {
      this.errorMessage.set('User ID not found.');
      return;
    }
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.successMessage.set(null);
    this.errorMessage.set(null);
    this.passwordForm.disable();

    const params = new HttpParams().set('user_id', this.userId);
    const payload = { user_password: this.passwordForm.getRawValue().new_password };

    this.http.patch('http://localhost:5000/users', payload, { params }).subscribe({
      next: () => {
        this.successMessage.set('Password updated successfully.');
        this.isSubmitting.set(false);
        this.passwordForm.reset();
        this.passwordForm.enable();

        const modalEl = document.getElementById('passwordModal');
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
        }
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set(err?.error?.message || 'Failed to update password.');
        this.isSubmitting.set(false);
        this.passwordForm.enable();
      }
    });
  }

  confirmDelete(): void {
    if (!this.ngoId) {
      alert('NGO ID not found.');
      return;
    }
    const params = new HttpParams().set('ngo_id', this.ngoId);

    this.http.delete('http://127.0.0.1:5000/ngos', { params }).subscribe({
      next: () => {
        localStorage.clear();
        this.router.navigate(['/auth/register']);
      },
      error: (err) => {
        console.error(err);
        alert('Failed to delete NGO account.');
      }
    });
  }

  openClick(): void {
    this.router.navigate(['/ngos/ngoprofile']);
  }

  openPasswordModal(): void {
    const modalEl = document.getElementById('passwordModal');
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  }
  openDeleteModal(): void {
    const modalEl = document.getElementById('deleteModal');
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  }
}
