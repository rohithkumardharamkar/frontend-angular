import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Correct import for NgModel

interface Donor {
  user_id: string;
  user_name: string;
  total_donated: number;
  campaigns_supported: number;
  total_contributions: number;
}

@Component({
  selector: 'app-recurring-donors',
  templateUrl: './recurring-donors.component.html',
  styleUrls: ['./recurring-donors.component.css'],
  standalone: true, 
  imports: [CommonModule, FormsModule] 
})
export class RecurringDonorsComponent implements OnInit {
  ngoId: string | null = localStorage.getItem('ngo_id');
  donors: Donor[] = [];
  totalAmount: number = 0;
  totalRecurringDonors: number = 0;
  page: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;
  isLoading: boolean = true;
  errorMessage: string = '';

  // Page size options
  pageSizeOptions: number[] = [5, 10, 20, 50];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    if (this.ngoId) {
      this.fetchRecurringDonors();
    } else {
      this.errorMessage = 'NGO ID not found in localStorage.';
      this.isLoading = false;
    }
  }

  fetchRecurringDonors(page: number = 1): void {
    if (!this.ngoId) return;

    this.isLoading = true;
    this.errorMessage = '';

    const params = new HttpParams()
      .set('ngo_id', this.ngoId)
      .set('page', page)
      .set('page_size', this.pageSize);

    this.http.get<any>('http://127.0.0.1:5000/ngos/donors', { params }).subscribe({
      next: (response) => {
        console.log(response);
        
        this.donors = response[0].recurring_donors || [];
        this.totalAmount = response[0].total_amount_received || 0;
        this.totalRecurringDonors = response[0].total_recurring_donors || 0;
        this.page = response.page || 1;
        this.pageSize = response.page_size || 10;
        this.totalPages = Math.ceil(this.totalRecurringDonors / this.pageSize);
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load donor data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.fetchRecurringDonors(page);
    }
  }

  previousPage() {
    if (this.page > 1) this.goToPage(this.page - 1);
  }

  nextPage() {
    if (this.page < this.totalPages) this.goToPage(this.page + 1);
  }

  changePageSize(size: number) {
    this.pageSize = size;
    this.fetchRecurringDonors(1); // reset to first page
  }
}
