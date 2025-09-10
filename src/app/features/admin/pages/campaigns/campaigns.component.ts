import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'admin-campaigns',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './campaigns.component.html',
  styleUrls: ['./campaigns.component.css']
})
export class AdminCampaignsComponent implements OnInit {
  campaigns: any[] = [];
  totalItems = 2;
  currentPage = 1;
  itemsPerPage = 4;
  loading = false;

  searchTerm = '';
  categoryFilter = 'All';
  locationFilter = 'All';
  sortBy = 'Amount High-Low';

  searchSubject = new Subject<string>();

  categories = ['All', 'Education', 'Health', 'Environment'];
  locations = ['All', 'Delhi', 'Mumbai', 'Hyderabad', 'Bangalore'];
  sortOptions = ['Amount High-Low', 'Amount Low-High'];

  showDeleteModal = false;
  campaignIdToDelete: string | null = null;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    
    this.searchSubject.pipe(debounceTime(300)).subscribe(value => {
      this.searchTerm = value;
      this.currentPage = 1;
      this.fetchCampaigns();
    });
    this.fetchCampaigns();
  }

  handleSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchSubject.next(input.value);
  }

  onFilterChange(): void {
    this.currentPage = 1; 
    this.fetchCampaigns();
  }

  onPageChange(page: number): void {
    if (page < 1) page = 1;
    if (page > this.totalPages) page = this.totalPages;
    if (page === this.currentPage) return;
    this.currentPage = page;
    this.fetchCampaigns();
  }

  fetchCampaigns(): void {
    this.loading = true;

    const params = new HttpParams()
      .set('search', this.searchTerm)
      .set('location', this.locationFilter !== 'All' ? this.locationFilter : '')
      .set('category', this.categoryFilter !== 'All' ? this.categoryFilter : '')
      .set('page', this.currentPage)
      .set('per_page', this.itemsPerPage);

    this.adminService.filterCampaigns(params).subscribe({
      next: (res: any) => {
        const data = res.data || [];
        this.campaigns = this.sortCampaigns(data);
        this.totalItems = res.total ?? data.length ?? 0;
        this.loading = false;
      },
      error: err => {
        console.error('Error fetching campaigns:', err);
        this.loading = false;
      }
    });
  }

  sortCampaigns(data: any[]): any[] {
    return this.sortBy === 'Amount High-Low'
      ? data.sort((a, b) => (b.raised_amount || 0) - (a.raised_amount || 0))
      : data.sort((a, b) => (a.raised_amount || 0) - (b.raised_amount || 0));
  }

  openDeleteModal(id: string): void {
    this.campaignIdToDelete = id;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.campaignIdToDelete = null;
  }

  confirmDelete(): void {
    if (!this.campaignIdToDelete) return;
    this.adminService.deleteCampaign(this.campaignIdToDelete).subscribe({
      next: () => {
        this.fetchCampaigns();
        this.closeDeleteModal();
      },
      error: err => {
        console.error('Failed to delete campaign', err);
        this.closeDeleteModal();
      }
    });
  }

  toggleStatus(campaign: any): void {
    const newStatus = campaign.status === 'Active' ? 'Inactive' : 'Active';
    this.adminService.updateCampaignStatus(campaign.campaign_id, newStatus).subscribe({
      next: () => (campaign.status = newStatus),
      error: err => console.error('Failed to toggle status', err)
    });
  }

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.itemsPerPage) ;
  }

  get pageNumbers(): number[] {
    const maxPages = 3;
    let start = Math.max(this.currentPage - Math.floor(maxPages / 2), 1);
    let end = Math.min(start + maxPages - 1, this.totalPages);
    start = Math.max(end - maxPages + 1, 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

  getDaysRemaining(endDate: string): number {
    const now = new Date();
    const end = new Date(endDate);
    const diff = end.getTime() - now.getTime();
    return Math.max(Math.ceil(diff / (1000 * 60 * 60 * 24)), 0);
  }
}
