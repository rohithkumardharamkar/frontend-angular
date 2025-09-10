import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PaymentsService } from '../../../../services/payments.service';

@Component({
  selector: 'app-payments',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.css'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class PaymentsComponent implements OnInit {
  paymentForm!: FormGroup;
  campaign_id!: string | null;
  user_id!: string | null;
  selectedAmount: number = 0;

  // Modal control
  confirmationModal = false;
  contributionModal = false;
  thankYouModal = false;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private paymentsService: PaymentsService
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.user_id = params.get('user_id');
      this.campaign_id = params.get('campaign_id');
    });

    this.paymentForm = this.fb.group({
      amount: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
      paymentType: ['', Validators.required]
    });
  }

  setAmount(value: number): void {
    this.paymentForm.get('amount')?.setValue(value);
    this.selectedAmount = value;
  }

  onSubmit(): void {
    if (this.paymentForm.valid) {
      this.confirmationModal = true;
    } else {
      this.paymentForm.markAllAsTouched();
    }
  }

  closeModals(): void {
    this.confirmationModal = false;
    this.contributionModal = false;
    this.thankYouModal = false;
  }

  proceedToContribution(): void {
    this.confirmationModal = false;
    this.contributionModal = true;
  }

  confirmContribution(): void {
    const payload = {
      user_id: this.user_id,
      campaign_id: this.campaign_id,
      ...this.paymentForm.value
    };

    this.paymentsService.makePayment(payload).subscribe({
      next: () => {
        this.contributionModal = false;
        this.thankYouModal = true;
      },
      error: () => {
        alert('Payment failed');
      }
    });
  }
}
