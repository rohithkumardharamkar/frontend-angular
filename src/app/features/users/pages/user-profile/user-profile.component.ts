import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { UsersService } from '../../../../services/users.service';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css'],
  imports:[CommonModule,ReactiveFormsModule,NgIf],
  standalone: true
})
export class UsersprofileComponent implements OnInit {
  profileForm!: FormGroup;
  previewUrl: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;
  loading = false;
  successMessage = '';
  errorMessage = '';
  photoError = '';
  userId: any;
  isEditing = false;

  constructor(private fb: FormBuilder, private userService: UsersService) {}

  ngOnInit(): void {
    this.userId = localStorage.getItem('user_id');
    this.initForm();
    if (this.userId) this.loadUserProfile();
    else this.errorMessage = 'User not logged in.';
  }

  private initForm(): void {
    this.profileForm = this.fb.group({
      user_name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50), Validators.pattern(/^[A-Za-z ]+$/)]],
      user_email: ['', [Validators.required, Validators.email]],
      user_mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
      user_gender: ['', Validators.required],
      user_dob: ['', [Validators.required, this.pastDateValidator]],
      user_address: ['', [Validators.minLength(5), Validators.maxLength(100)]],
      user_city: ['', [Validators.pattern(/^[A-Za-z ]+$/)]],
      user_state: ['', [Validators.pattern(/^[A-Za-z ]+$/)]],
      user_zip: ['', [Validators.pattern(/^[0-9]{5,6}$/)]],
      user_country: ['', [Validators.pattern(/^[A-Za-z ]+$/)]]
    });
  }

  private pastDateValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    return new Date(control.value) >= new Date() ? { futureDate: true } : null;
  }

  enableEdit(): void {
    this.isEditing = true;
  }

  loadUserProfile(): void {
    this.loading = true;
    this.userService.getUserProfile(this.userId!).subscribe({
      next: (data) => {
        const user = data.user_data || {};
        this.profileForm.patchValue({
          user_name: user.user_name || '',
          user_email: user.user_email || '',
          user_mobile: user.user_mobile || '',
          user_gender: user.user_gender ? user.user_gender.split('.')[1] : '',
          user_dob: user.user_dob ? user.user_dob.split('T')[0] : '',
          user_address: user.user_address || '',
          user_city: user.user_city || '',
          user_state: user.user_state || '',
          user_zip: user.user_zip || '',
          user_country: user.user_country || ''
        });
        this.previewUrl = user.user_profile_photo ? `data:image/png;base64,${user.user_profile_photo}` : null;
        this.loading = false;
      },
      error: (err) => { console.error(err); this.errorMessage = 'Failed to load profile.'; this.loading = false; }
    });
  }

  onFileChange(event: Event): void {
    if (!this.isEditing) return;
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { this.photoError = 'Select a valid image.'; return; }
    if (file.size > 5 * 1024 * 1024) { this.photoError = 'Max size 5MB.'; return; }
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = () => (this.previewUrl = reader.result);
    reader.readAsDataURL(file);
    this.photoError = '';
    this.profileForm.markAsDirty();
  }

  removePhoto(): void {
    if (!this.isEditing) return;
    this.previewUrl = null;
    this.selectedFile = null;
    this.profileForm.markAsDirty();
  }

  isPhotoMissing(): boolean {
    return !this.previewUrl && !this.selectedFile;
  }

  onSubmit(): void {
    if (!this.isEditing) return;

    this.markFormGroupTouched();
    if (this.profileForm.invalid || this.isPhotoMissing()) {
      this.errorMessage = this.isPhotoMissing() ? 'Profile photo is required.' : 'Please fill all required fields correctly.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formData = new FormData();
    Object.entries(this.profileForm.value).forEach(([key, value]) => {
      const stringValue = value != null ? String(value) : '';
      formData.append(key, stringValue);
    });
    if (this.selectedFile) formData.append('user_profile_photo', this.selectedFile);

    this.userService.updateUserProfile(this.userId, formData).subscribe({
      next: () => {
        this.successMessage = 'Profile updated successfully!';
        this.loading = false;
        this.isEditing = false;

        // Refresh the page after 2 seconds
        setTimeout(() => {
          window.location.reload();
        },500);
      },
      error: () => { this.errorMessage = 'Failed to update profile.'; this.loading = false; }
    });
  }

  onCancel(): void {
    this.isEditing = false;
    this.selectedFile = null;
    this.loadUserProfile();
  }

  private markFormGroupTouched(): void {
    Object.values(this.profileForm.controls).forEach(c => c.markAsTouched());
  }

  hasError(fieldName: string): boolean {
    const f = this.profileForm.get(fieldName);
    return !!(f && f.invalid && f.touched);
  }

  getErrorMessage(fieldName: string): string {
    const f = this.profileForm.get(fieldName);
    if (!f || !f.errors || !f.touched) return '';
    if (f.errors['required']) return `${this.getLabel(fieldName)} is required.`;
    if (f.errors['email']) return 'Enter a valid email.';
    if (f.errors['pattern']) return `${this.getLabel(fieldName)} contains invalid characters.`;
    if (f.errors['minlength']) return `${this.getLabel(fieldName)} is too short.`;
    if (f.errors['maxlength']) return `${this.getLabel(fieldName)} is too long.`;
    if (f.errors['futureDate']) return 'Date cannot be in the future.';
    return '';
  }

  private getLabel(fieldName: string): string {
    const labels: Record<string, string> = {
      user_name: 'Full Name', user_email: 'Email', user_mobile: 'Mobile Number',
      user_gender: 'Gender', user_dob: 'Date of Birth', user_address: 'Address',
      user_city: 'City', user_state: 'State', user_zip: 'ZIP Code', user_country: 'Country'
    };
    return labels[fieldName] || fieldName;
  }
}
