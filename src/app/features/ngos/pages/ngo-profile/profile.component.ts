import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { filter, take } from 'rxjs/operators';
import { NgosService } from '../../../../services/ngos.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ngo-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class NgoProfileComponent implements OnInit {
  ngoProfileForm!: FormGroup;
  selectedPhoto: File | null = null;
  photoPreview: string | null = null;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  loading: boolean = false;
  isEditing: boolean = false;

  user_id!: string;
  ngo_id!: string;
  indianStates: string[] = ['Maharashtra', 'Uttar Pradesh', 'Tamil Nadu', 'Karnataka', 'West Bengal', 'Telangana'];

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  constructor(private fb: FormBuilder, private store: Store<any>, private ngoService: NgosService) {}

  ngOnInit(): void {
    this.initForm();

    this.store
      .select('user')
      .pipe(filter(u => !!u?.user_id), take(1))
      .subscribe(user => {
        this.user_id = user.user_id;
        const storedNgoId = localStorage.getItem('ngo_id');
        if (storedNgoId) this.ngo_id = storedNgoId;
        this.loadNgoDetails();
      });
  }

  initForm(): void {
    this.ngoProfileForm = this.fb.group({
      ngo_name: ['', [Validators.required, Validators.minLength(3)]],
      ngo_location: ['', Validators.required],
      ngo_mission: ['', [Validators.required, Validators.minLength(20)]],
    });
  }

  enableEdit(): void {
    this.isEditing = true;
  }

  loadNgoDetails(): void {
    if (!this.user_id) return;

    this.loading = true;
    this.ngoService.getNgoDetails(this.user_id).subscribe({
      next: (res: any) => {
        this.loading = false;
        const ngo = res.items[0];
        if (!ngo) return;

        this.ngo_id = ngo.ngo_id;
        localStorage.setItem('ngo_id', this.ngo_id);

        this.ngoProfileForm.patchValue({
          ngo_name: ngo.ngo_name || '',
          ngo_location: ngo.ngo_location || '',
          ngo_mission: ngo.ngo_mission || '',
        });

        if (ngo.ngo_photo) this.photoPreview = `data:image/png;base64,${ngo.ngo_photo}`;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Failed to load NGO details.';
      },
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    this.selectedPhoto = file;
    this.errorMessage = null;

    const reader = new FileReader();
    reader.onload = e => (this.photoPreview = e.target?.result as string);
    reader.readAsDataURL(file);
  }

  removePhoto(): void {
    this.selectedPhoto = null;
    this.photoPreview = null;
    if (this.fileInput) this.fileInput.nativeElement.value = '';
  }

  resetForm(): void {
    this.ngoProfileForm.reset();
    this.photoPreview = null;
    this.selectedPhoto = null;
    this.errorMessage = null;
    this.successMessage = null;
  }

  onSubmit(): void {
    // Mark all controls as touched to display errors
    Object.keys(this.ngoProfileForm.controls).forEach(field => {
      const control = this.ngoProfileForm.get(field);
      control?.markAsTouched({ onlySelf: true });
    });

    if (this.ngoProfileForm.invalid) return;

    this.loading = true;
    this.errorMessage = null;
    this.successMessage = null;

    const formData = new FormData();
    formData.append('user_id', this.user_id);
    formData.append('ngo_id', this.ngo_id);
    formData.append('ngo_name', this.ngoProfileForm.get('ngo_name')?.value);
    formData.append('ngo_location', this.ngoProfileForm.get('ngo_location')?.value);
    formData.append('ngo_mission', this.ngoProfileForm.get('ngo_mission')?.value);
    if (this.selectedPhoto) formData.append('ngo_photo', this.selectedPhoto);

    this.ngoService.updateNgoDetails(formData).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'NGO profile updated successfully.';
        this.isEditing = false; // Disable editing after save
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Failed to update NGO profile.';
      },
    });
  }

  hasError(controlName: string): boolean {
    const control = this.ngoProfileForm.get(controlName);
    return control ? control.invalid && control.touched : false;
  }

  getErrorMessage(controlName: string): string {
    const control = this.ngoProfileForm.get(controlName);
    if (!control) return '';
    if (control.hasError('required')) return 'This field is required.';
    if (control.hasError('minlength')) return `Minimum ${control.errors?.['minlength']?.requiredLength} characters required.`;
    return '';
  }
}
