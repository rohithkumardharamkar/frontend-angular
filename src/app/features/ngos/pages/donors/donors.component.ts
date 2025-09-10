import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgosService } from '../../../../services/ngos.service';

interface Donor {
  user_id: string;
  username: string;
  donation_count: number;
  total_donated: number;
}

@Component({
  selector: 'app-donors-all',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './donors.component.html',
  styleUrls: ['./donors.component.css'],
})
export class DonorsComponent implements OnInit {
  donors: Donor[] = [];
  filteredDonors: Donor[] = [];
  paginatedDonors: Donor[] = [];

  loading = false;
  error = '';
  searchTerm = '';

  currentPage = 1;
  itemsPerPage = 10;
  totalItems = 0;
  totalPages = 0;

  sortDirection: 'asc' | 'desc' = 'desc';
  private ngoId = localStorage.getItem('ngo_id');

  constructor(private ngosService: NgosService) {}

  ngOnInit() {
    this.loadDonors();
  }

  loadDonors() {
    if (!this.ngoId) return;
    this.loading = true;
    this.error = '';
    this.ngosService.getDonorsSummary(this.ngoId).subscribe({
      next: (response) => {
        console.log(response);
        
        this.donors = response[0].donors || [];
        this.filteredDonors = [...this.donors];
        this.applySorting();
        this.updatePagination();
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load donors data';
        this.loading = false;
      },
    });
  }

  onSearch() {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredDonors = term
      ? this.donors.filter((donor) =>
          donor.username.toLowerCase().includes(term)
        )
      : [...this.donors];
    this.currentPage = 1;
    this.applySorting();
    this.updatePagination();
  }

  toggleSort() {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    this.applySorting();
    this.updatePagination();
  }

  applySorting() {
    this.filteredDonors.sort((a, b) => {
      return this.sortDirection === 'asc'
        ? a.total_donated - b.total_donated
        : b.total_donated - a.total_donated;
    });
  }

  updatePagination() {
    this.totalItems = this.filteredDonors.length;
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
    this.updatePaginatedDonors();
  }

  updatePaginatedDonors() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedDonors = this.filteredDonors.slice(startIndex, endIndex);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePaginatedDonors();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedDonors();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedDonors();
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(amount);
  }
}
