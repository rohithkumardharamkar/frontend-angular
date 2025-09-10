import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BeneficiariesService } from '../../../../services/beneficiaries.service';

@Component({
  selector: 'app-add-beneficiaries',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-beneficiaries.component.html',
  styleUrls: ['./add-beneficiaries.component.css']
})
export class AddBeneficiariesComponent implements OnInit {
  Math = Math;
  beneficiaryForm!: FormGroup;
  submitted = false;
  responseMsg = '';
  showModal = false;
  modalData: any = {};

  beneficiaries: any[] = [];
  campaignId = '';
  currentPage = 1;
  itemsPerPage = 5;
  totalItems = 0;
  showForm = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private beneficiariesService: BeneficiariesService
  ) {}

  ngOnInit(): void {
    this.campaignId = this.route.snapshot.queryParamMap.get('campaign_id') || '';

    this.beneficiaryForm = this.fb.group({
      campaign_id: [this.campaignId, Validators.required],
      beneficiary_name: ['', Validators.required],
      beneficiary_address: ['', Validators.required],
      beneficiary_amount: ['', [Validators.required, Validators.min(1)]],
      beneficiary_purpose: ['', Validators.required],
    });

    if (this.campaignId) {
      this.loadBeneficiaries(this.currentPage);
    }
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.beneficiaryForm.invalid) return;

    const formData = this.beneficiaryForm.value;
    this.modalData = formData;

    this.beneficiariesService.addBeneficiary(formData).subscribe({
      next: (res: any) => {
        this.responseMsg = res.message;
        this.showModal = true;
        this.beneficiaryForm.reset();
        this.submitted = false;

        this.loadBeneficiaries(this.currentPage);
      },
      error: (err) => {
        this.responseMsg = err.error?.message || 'Server Error';
      },
    });
  }

  closeModal(): void {
    this.showModal = false;
  }

  loadBeneficiaries(page: number = 1): void {
    this.beneficiariesService
      .getBeneficiariesByCampaign(this.campaignId, page, this.itemsPerPage)
      .subscribe({
        next: (res: any) => {
          this.beneficiaries = res.beneficiaries || [];
          this.totalItems = res.pagination?.total || 0;
          this.currentPage = page;
        },
        error: (err) => {
          console.error('Error loading beneficiaries:', err);
          this.beneficiaries = [];
          this.totalItems = 0;
        }
      });
  }

  goToPage(page: number): void {
    if (page < 1 || page > Math.ceil(this.totalItems / this.itemsPerPage)) return;
    this.loadBeneficiaries(page);
  }
}
