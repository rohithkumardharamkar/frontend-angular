import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { debounceTime, distinctUntilChanged, switchMap, tap } from 'rxjs';
import { CampaignsService } from '../../../../services/campaigns.service';

@Component({
  selector: 'app-viewcampaigns',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './viewcampaigns.component.html',
  styleUrls: ['./viewcampaigns.component.css'],
})
export class ViewcampaignsComponent implements OnInit {
  campaigns: any[] = [];
  locations: string[] = [];
  categories: string[] = [];

  searchControl = new FormControl('');
  selectedLocation: string = '';
  selectedCategory: string = '';
  currentPage: number = 1;
  totalPages: number = 1;
  perPage: number = 3;

  loading: boolean = false;

  constructor(private campaignsService: CampaignsService) {}

  ngOnInit(): void {
    // Initial load
    this.fetchCampaigns(true).subscribe();

    // Debounced search
    this.searchControl.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        tap(() => (this.currentPage = 1)),
        switchMap(() => this.fetchCampaigns())
      )
      .subscribe();
  }

  fetchCampaigns(initialLoad = false) {
    this.loading = true;

    const params = {
      search: this.searchControl.value || '',
      location: this.selectedLocation || '',
      category: this.selectedCategory || '',
      page: this.currentPage,
      per_page: this.perPage,
    };

    return this.campaignsService.getCampaigns(params).pipe(
      tap((response) => {
        this.campaigns = response.data || [];
        this.totalPages = response.total_pages || 1;
        this.loading = false;
      })
    );
  }

  onFilterChange(): void {
    this.currentPage = 1;
    this.fetchCampaigns().subscribe();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.fetchCampaigns().subscribe();
  }
}
