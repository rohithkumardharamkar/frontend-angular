import { CommonModule, NgFor, NgIf } from '@angular/common';
import { HttpClient ,HttpClientModule, HttpParams} from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-donations',
  imports: [NgFor,CommonModule,HttpClientModule,FormsModule],
  templateUrl: './donations.component.html',
  styleUrl: './donations.component.css'
})
export class DonationsComponent  implements OnInit {

  userDonations: any[] = [];
  selectedDonation: any = null;
  sortBy: string = 'Latest';
  
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const userId = localStorage.getItem('user_id');
    if (userId) {
      const apiUrl = `http://127.0.0.1:4000/payments/users?user_id=${userId}`;
      this.http.get<any[]>(apiUrl).subscribe({
        next: (data) => {
          this.userDonations = data;
          this.sortDonations();
        },
        error: (err) => console.error('Error fetching donations:', err)
      });
    }
  }

  openModal(donation: any): void {
    this.selectedDonation = donation;
  }

  closeModal(): void {
    this.selectedDonation = null;
  }

  onSortChange(event: any): void {
    this.sortBy = event.target.value;
    this.sortDonations();
  }

  sortDonations(): void {
    if (this.sortBy === 'Latest') {
      this.userDonations.sort((a, b) => new Date(b.createdAt || b.created_time).getTime() - new Date(a.createdAt || a.created_time).getTime());
    } else if (this.sortBy === 'Oldest') {
      this.userDonations.sort((a, b) => new Date(a.createdAt || a.created_time).getTime() - new Date(b.createdAt || b.created_time).getTime());
    } else if (this.sortBy === 'Amount_High') {
      this.userDonations.sort((a, b) => b.payments.amount - a.payments.amount);
    } else if (this.sortBy === 'Amount_Low') {
      this.userDonations.sort((a, b) => a.payments.amount - b.payments.amount);
    }
  }

  getPaymentStatus(donation: any): string {
    return donation.payments.status || 'Paid';
  }

  getPaymentStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'status-paid';
      case 'unpaid':
        return 'status-unpaid';
      case 'pending':
        return 'status-pending';
      default:
        return 'status-default';
    }
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  viewDetails(donation: any): void {
    this.openModal(donation);
  }

  downloadReceipt(donation: any): void {
    console.log('Downloading receipt for:', donation.payments.id);
  }
}