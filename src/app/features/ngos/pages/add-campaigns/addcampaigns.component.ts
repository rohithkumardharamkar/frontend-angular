import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CampaignsService } from '../../../../services/campaigns.service';

@Component({
  selector: 'app-campaign',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, RouterModule],
  templateUrl: './addcampaigns.component.html',
  styleUrls: ['./addcampaigns.component.css']
})
export class CampaignFormComponent {
  campaignForm!: FormGroup;
  selectedFile: File | null = null;
  fileError: string = '';
  showSuccessModal = false;
  errorMessage = '';
  isSubmitting = false;
  submitted = false; 

  ngo_id = localStorage.getItem('ngo_id') || null;
  today = new Date().toISOString().split('T')[0];

  constructor(
    private fb: FormBuilder,
    private campaignsService: CampaignsService,
    private router: Router
  ) {
    this.campaignForm = this.fb.group({
      ngo_id: [this.ngo_id],
      campaign_name: ['', [Validators.required, Validators.pattern(/^[A-Za-z ]+$/)]],
      campaign_location: ['', Validators.required],
      campaign_description: ['', [Validators.required, Validators.maxLength(2000)]],
      campaign_date: ['', Validators.required],
      campaign_category: ['', Validators.required],
      target_amount: [
        '',
        [
          Validators.required,
          Validators.min(100),
          Validators.max(10000000),
          Validators.pattern(/^[1-9][0-9]*$/)
        ]
      ]
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      if (!file.type.startsWith('image/')) {
        this.fileError = 'Only image files are allowed';
        this.selectedFile = null;
      } else if (file.size > 5 * 1024 * 1024) {
        this.fileError = 'File size must be ≤ 5MB';
        this.selectedFile = null;
      } else {
        this.fileError = '';
        this.selectedFile = file;
      }
    }
  }

  onCampaignSubmit() {
    this.submitted = true; 

    if (this.campaignForm.invalid) {
      return; 
    }

    this.errorMessage = '';
    this.isSubmitting = true;

    const formData = new FormData();
    Object.entries(this.campaignForm.value).forEach(([key, value]) => {
      formData.append(key, value as string);
    });
    if (this.selectedFile) {
      formData.append('campaign_logo', this.selectedFile);
    }

    this.campaignsService.createCampaign(formData).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showSuccessModal = true;

        setTimeout(() => {
          this.showSuccessModal = false;
          this.campaignForm.reset({ ngo_id: this.ngo_id });
          this.selectedFile = null;
          this.submitted = false; 
          this.router.navigate(['/ngos/campaignss']);
        }, 2500);
      },
      error: (err) => {
        console.error('Error:', err);
        this.isSubmitting = false;
        this.errorMessage = err.status === 0
          ? 'Server is down. Please try again later.'
          : err.error?.message || 'Something went wrong. Please try again.';
      }
    });
  }
}
