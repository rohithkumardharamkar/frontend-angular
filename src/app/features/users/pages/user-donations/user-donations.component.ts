import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentsService } from '../../../../services/payments.service';
import { Subject } from 'rxjs';
import { throttleTime } from 'rxjs/operators';

interface Payment {
  payment_id: string;
  user_id: string;
  campaign_id: string;
  payment_type: string;
  payment_amount: number;
  created_at: string;
  updated_at: string;
}

interface Campaign {
  id: string;
  name: string;
  location: string;
}

interface NGO {
  id: string;
  name: string;
  location: string;
}

interface DonationRecord {
  payment: Payment;
  campaign: Campaign;
  ngo: NGO;
}

@Component({
  selector: 'app-user-donations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-donations.component.html',
  styleUrls: ['./user-donations.component.css']
})
export class UserDonationsComponent implements OnInit {
  userDonations: DonationRecord[] = [];
  selectedDonation: DonationRecord | null = null;
  totalAmountDonated: number = 0;
  uniqueNGOsCount: number = 0;
  loading: boolean = false;
  error: string | null = null;

  // Subject to handle throttled API calls
  private loadDonationsTrigger = new Subject<void>();

  constructor(private paymentsService: PaymentsService) {}

  ngOnInit(): void {
    // Throttle multiple calls within 3 seconds
    this.loadDonationsTrigger.pipe(
      throttleTime(1000)
    ).subscribe(() => this.fetchDonations());

    // Initial load
    this.loadUserDonations();
  }

  // Trigger throttled load
  loadUserDonations(): void {
    this.loadDonationsTrigger.next();
  }

  // Actual API call
  private fetchDonations(): void {
    const userId = localStorage.getItem('user_id');
    if (!userId) {
      this.error = 'User ID not found. Please log in again.';
      return;
    }

    this.loading = true;
    this.error = null;

    this.paymentsService.getDonationssByCampaign(userId).subscribe({
      next: (response: any) => {
        this.userDonations = (response?.payments || []).map((d: any) => ({
          payment: d.payment,
          campaign: d.campaign,
          ngo: d.ngo
        }));

        this.totalAmountDonated = response?.total_amount_donated || 0;
        this.calculateUniqueNGOs();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching donations:', err);
        this.error = 'Failed to load donations. Please try again later.';
        this.loading = false;
      }
    });
  }

  private calculateUniqueNGOs(): void {
    const ngoIds = new Set(this.userDonations.map(d => d.ngo.id));
    this.uniqueNGOsCount = ngoIds.size;
  }

  trackByPaymentId(index: number, donation: DonationRecord): string {
    return donation.payment.payment_id;
  }

  openModal(donation: DonationRecord): void {
    this.selectedDonation = donation;
  }

  closeModal(): void {
    this.selectedDonation = null;
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getPaymentTypeIcon(paymentType: string): string {
    switch (paymentType.toLowerCase()) {
      case 'upi': return 'fas fa-mobile-alt';
      case 'card': return 'fas fa-credit-card';
      case 'netbanking': return 'fas fa-university';
      default: return 'fas fa-wallet';
    }
  }

  retryLoad(): void {
    this.loadUserDonations(); // throttled automatically
  }
}
