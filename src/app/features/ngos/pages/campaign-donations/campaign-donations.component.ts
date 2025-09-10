import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentsService } from '../../../../services/payments.service';

interface Donation {
  id: string;
  donorName: string;
  amount: number;
  date: string;
}

interface ApiResponse {
  data: Donation[];
  total: number;
  page: number;
  pageSize: number;
}

@Component({
  selector: 'app-campaign-donations',
  templateUrl: './campaign-donations.component.html',
  styleUrls: ['./campaign-donations.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class CampaignDonationsComponent implements OnInit {
  donations: Donation[] = [];
  campaignId = 'e7c67b28-fb9a-4908-97a5-45694369bb6e';

  currentPage = 1;
  pageSize = 5;
  totalDonations = 0;
  totalPages = 0;

  loading = false;
  errorMsg = '';

  constructor(private paymentsService: PaymentsService) {}

  ngOnInit(): void {
    this.fetchDonations();
  }

  fetchDonations(): void {
    this.loading = true;
    this.errorMsg = '';

    this.paymentsService.getDonationsByCampaign(this.campaignId, this.currentPage, this.pageSize)
      .subscribe({
        next: (res: ApiResponse) => {
          this.donations = res.data;
          this.totalDonations = res.total;
          this.totalPages = Math.ceil(this.totalDonations / this.pageSize);
          this.loading = false;
        },
        error: (err) => {
          this.errorMsg = 'Failed to load donations. Please try again later.';
          this.loading = false;
          console.error('API Error:', err);
        },
      });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.fetchDonations();
  }
}
