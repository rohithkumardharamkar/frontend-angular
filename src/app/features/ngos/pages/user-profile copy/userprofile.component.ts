import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-userprofile',
  templateUrl: './userprofile.component.html',
  styleUrls: ['./userprofile.component.css'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule]
})
export class UserprofileComponent implements OnInit {
  profileForm!: FormGroup;
  previewUrl: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;
  loading = false;
  successMessage = '';
  errorMessage = '';

  userId = localStorage.getItem('user_id');

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.initForm();
    this.loadUserProfile();
  }

  // Initialize form with full validations
  initForm() {
    this.profileForm = this.fb.group({
      user_name: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50),
          Validators.pattern(/^[A-Za-z ]+$/) // letters and spaces only
        ]
      ],
      user_email: ['', [Validators.required, Validators.email]],
      user_mobile: [
        '',
        [          Validators.required,

          Validators.pattern(/^[0-9]{10,15}$/) // 10-15 digits only
        ]
      ],
      user_gender: ['', Validators.required],
      user_dob: ['', [Validators.required, this.pastDateValidator]],
      user_address: [
        '',
        [
          Validators.minLength(5),
          Validators.maxLength(100),
        ]
      ],
      user_city: [
        '',
        [
          Validators.pattern(/^[A-Za-z ]+$/)
        ]
      ],
      user_state: [
        '',
        [
          Validators.pattern(/^[A-Za-z ]+$/)
        ]
      ],
      user_zip: [
        '',
        [
          Validators.pattern(/^[0-9]{5,6}$/) // 5-6 digits only
        ]
      ],
      user_country: [
        '',
        [
          Validators.pattern(/^[A-Za-z ]+$/)
        ]
      ]
    });
  }

  // Custom validator: date must be in the past
  pastDateValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const today = new Date();
    const enteredDate = new Date(control.value);
    return enteredDate >= today ? { futureDate: true } : null;
  }

  // Fetch user profile and set form values
  loadUserProfile() {
    this.loading = true;
    this.http.get<any>(`http://localhost:4000/users?user_id=${this.userId}`)
      .subscribe({
        next: (data) => {
          const user = data.user_data;
          this.profileForm.patchValue({
            user_name: user.user_name || '',
            user_email: user.user_email || '',
            user_mobile: user.user_mobile || '',
            user_gender: user.user_gender || '',
            user_dob: user.user_dob ? user.user_dob.split('T')[0] : '',
            user_address: user.user_address || '',
            user_city: user.user_city || '',
            user_state: user.user_state || '',
            user_zip: user.user_zip || '',
            user_country: user.user_country || ''
          });

          this.previewUrl = user.user_profile_photo
            ? `data:image/png;base64,${user.user_profile_photo}`
            : null;

          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading profile:', err);
          this.errorMessage = 'Failed to load user profile. Please try again.';
          this.loading = false;
          this.clearMessages();
        }
      });
  }

  // File change event
  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        this.errorMessage = 'Please select a valid image file.';
        this.clearMessages();
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        this.errorMessage = 'Image size should be less than 5MB.';
        this.clearMessages();
        return;
      }
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => (this.previewUrl = reader.result);
      reader.readAsDataURL(file);
    }
  }

  // Remove photo
  removePhoto() {
    this.previewUrl = null;
    this.selectedFile = null;
    (document.getElementById('photoUpload') as HTMLInputElement).value = '';
  }

  // Submit form
  onSubmit() {
    if (this.profileForm.invalid) {
      this.markFormGroupTouched();
      this.errorMessage = 'Please fill in all required fields correctly.';
      this.clearMessages();
      return;
    }

    this.loading = true;
    this.clearMessages(false);

    const formData = new FormData();
    Object.keys(this.profileForm.value).forEach(key => {
      let value = this.profileForm.value[key];
      if (typeof value === 'string') {
      value = value.trim();
    }
      if (key === 'user_dob' && value) {
        value = new Date(value).toISOString().split('T')[0];
      }
      formData.append(key, value ?? '');
    });

    if (this.selectedFile) {
      formData.append('user_profile_photo', this.selectedFile);
    } else if (!this.previewUrl) {
      formData.append('remove_photo', 'true'); // optional flag for backend
    }

    this.http.patch(
      `http://localhost:4000/users?user_id=${this.userId}`,
      formData
    ).subscribe({
      next: () => {
        this.successMessage = 'Profile updated successfully!';
        this.loading = false;
        this.selectedFile = null;
        this.clearMessages();
      },
      error: (err) => {
        console.error('Update error:', err);
        this.errorMessage = err.error?.message || 'Failed to update profile. Please try again.';
        this.loading = false;
        this.clearMessages();
      }
    });
  }

  onCancel() {
    this.loadUserProfile();
    this.selectedFile = null;
    this.clearMessages(false);
  }

  private markFormGroupTouched() {
    Object.keys(this.profileForm.controls).forEach(field => {
      const control = this.profileForm.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }

  private clearMessages(auto: boolean = true) {
    if (auto) {
      setTimeout(() => {
        this.successMessage = '';
        this.errorMessage = '';
      }, 5000);
    } else {
      this.successMessage = '';
      this.errorMessage = '';
    }
  }

  hasError(fieldName: string): boolean {
    const field = this.profileForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getErrorMessage(fieldName: string): string {
    const field = this.profileForm.get(fieldName);
    if (field && field.errors && field.touched) {
      if (field.errors['required']) {
        return `${this.getFieldLabel(fieldName)} is required.`;
      }
      if (field.errors['email']) {
        return 'Please enter a valid email address.';
      }
      if (field.errors['pattern']) {
        if (fieldName === 'user_mobile') return 'Enter a valid mobile number.';
        if (fieldName === 'user_zip') return 'ZIP code must be 5-6 digits.';
        return `${this.getFieldLabel(fieldName)} contains invalid characters.`;
      }
      if (field.errors['minlength']) {
        return `${this.getFieldLabel(fieldName)} is too short.`;
      }
      if (field.errors['maxlength']) {
        return `${this.getFieldLabel(fieldName)} is too long.`;
      }
      if (field.errors['futureDate']) {
        return 'Date of Birth cannot be in the future.';
      }
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      user_name: 'Full Name',
      user_email: 'Email Address',
      user_mobile: 'Mobile Number',
      user_gender: 'Gender',
      user_dob: 'Date of Birth',
      user_address: 'Address',
      user_city: 'City',
      user_state: 'State',
      user_zip: 'ZIP Code',
      user_country: 'Country'
    };
    return labels[fieldName] || fieldName;
  }
}
