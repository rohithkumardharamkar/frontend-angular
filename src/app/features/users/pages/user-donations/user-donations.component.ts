import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentsService } from '../../../../services/payments.service';
import { Subject } from 'rxjs';
import { throttleTime } from 'rxjs/operators';
import jsPDF from 'jspdf';

interface Payment { payment_id: string; user_id: string; campaign_id: string; payment_type: string; payment_amount: number; created_at: string; updated_at: string; }
interface Campaign { id: string; name: string; location: string; }
interface NGO { id: string; name: string; location: string; }
interface DonationRecord { payment: Payment; campaign: Campaign; ngo: NGO; }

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

  private loadDonationsTrigger = new Subject<void>();

  // Pagination
  pageSize: number = 4;
  currentPage: number = 1;
  totalPages: number = 1;

  constructor(private paymentsService: PaymentsService) {}

  ngOnInit(): void {
    this.loadDonationsTrigger.pipe(throttleTime(1000)).subscribe(() => this.fetchDonations());
    this.loadUserDonations();
  }

  loadUserDonations(): void { this.loadDonationsTrigger.next(); }

  private fetchDonations(): void {
    const userId = localStorage.getItem('user_id');
    if (!userId) { this.error = 'User ID not found. Please log in again.'; return; }

    this.loading = true;
    this.error = null;

    this.paymentsService.getDonationssByCampaign(userId).subscribe({
      next: (response: any) => {
        this.userDonations = (response?.payments || []).map((d: any) => ({
          payment: d.payment, campaign: d.campaign, ngo: d.ngo
        }));
        this.totalAmountDonated = response?.total_amount_donated || 0;
        this.calculateUniqueNGOs();
        this.totalPages = Math.ceil(this.userDonations.length / this.pageSize);
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load donations. Please try again later.';
        this.loading = false;
      }
    });
  }

  private calculateUniqueNGOs(): void {
    const ngoIds = new Set(this.userDonations.map(d => d.ngo.id));
    this.uniqueNGOsCount = ngoIds.size;
  }

  trackByPaymentId(index: number, donation: DonationRecord): string { return donation.payment.payment_id; }

  openModal(donation: DonationRecord): void { this.selectedDonation = donation; }
  closeModal(): void { this.selectedDonation = null; }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }

  getPaymentTypeIcon(paymentType: string): string {
    switch (paymentType.toLowerCase()) {
      case 'upi': return 'fa-solid fa-mobile-alt';
      case 'card': return 'fa-solid fa-credit-card';
      case 'netbanking': return 'fa-solid fa-university';
      default: return 'fa-solid fa-wallet';
    }
  }

  retryLoad(): void { this.loadUserDonations(); }

  downloadReceipt(donation: DonationRecord): void {
    const doc = new jsPDF();
    doc.setFontSize(18); doc.text("Donation Receipt", 14, 20);
    doc.setFontSize(12);
    doc.text(`Receipt ID: ${donation.payment.payment_id}`, 14, 35);
    doc.text(`Campaign: ${donation.campaign.name}`, 14, 45);
    doc.text(`NGO: ${donation.ngo.name}`, 14, 55);
    doc.text(`Amount: ${this.formatCurrency(donation.payment.payment_amount)}`, 14, 65);
    doc.text(`Payment Type: ${donation.payment.payment_type}`, 14, 75);
    doc.text(`Date: ${this.formatDate(donation.payment.created_at)}`, 14, 85);
    doc.setFontSize(10);
    doc.text("Thank you for your generous contribution!", 14, 105);
    doc.save(`Donation_Receipt_${donation.payment.payment_id}.pdf`);
  }

  // Pagination Methods
  paginatedDonations(): DonationRecord[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.userDonations.slice(start, start + this.pageSize);
  }

  totalPagesArray(): number[] { return Array.from({ length: this.totalPages }, (_, i) => i + 1); }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
  }
}
