import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, throttleTime } from 'rxjs/operators';
import { CampaignsService } from '../../../../services/campaigns.service';

@Component({
  selector: 'app-campaigns-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './campaigns.component.html',
  styleUrls: ['./campaigns.component.css'],
})
export class DonorCampaignsComponent implements OnInit, OnDestroy {
  campaigns: any[] = [];
  ngoId: string = '';
  searchTerm: string = '';
  searchLocation: string = '';
  searchCategory: string = '';
  currentPage = 1;

  locations = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'];
  categories = ['Health', 'Education', 'Environment', 'Women Empowerment', 'Animal Welfare'];

  private searchTerm$ = new Subject<string>();
  private filterChange$ = new Subject<void>();
  private subscriptions: Subscription = new Subscription();

  constructor(
    private campaignsService: CampaignsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get ngo_id from query params
    const ngoSub = this.route.queryParams.subscribe(params => {
      const id = params['ngo_id'];
      if (id) {
        this.ngoId = id;
        this.loadCampaigns();
      } else {
        console.error('No ngo_id found in query parameters.');
      }
    });
    this.subscriptions.add(ngoSub);

    // Debounced search
    const searchSub = this.searchTerm$.pipe(debounceTime(500), distinctUntilChanged())
      .subscribe(() => this.triggerFilter());

    // Throttle filter changes
    const filterSub = this.filterChange$.pipe(throttleTime(1000))
      .subscribe(() => this.loadCampaigns());

    this.subscriptions.add(searchSub);
    this.subscriptions.add(filterSub);
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  onSearchTermChange(value: string) {
    this.searchTerm = value;
    this.searchTerm$.next(value);
  }

  onFilterChange() {
    this.filterChange$.next();
  }

  triggerFilter() {
    this.currentPage = 1;
    this.loadCampaigns();
  }

  loadCampaigns() {
    this.campaignsService
      .getNgoCampaigns(
        this.ngoId,
        this.currentPage,
        this.searchTerm,
        this.searchLocation,
        this.searchCategory
      )
      .subscribe({
        next: (res) => {
          console.log('Full API response:', res); // Log full response
          this.campaigns = res.data || [];
          console.log('Processed campaigns:', this.campaigns); // Log campaigns array
        },
        error: (err) => console.error('Error fetching campaigns:', err),
      });
  }

  viewBeneficiaries(campaign_id: string) {
    this.router.navigate(['/impact'], { queryParams: { campaign_id } });
  }

  goToPage(page: number) {
    if (page < 1) return;
    this.currentPage = page;
    this.loadCampaigns();
  }

  resetFilters() {
    this.searchTerm = '';
    this.searchLocation = '';
    this.searchCategory = '';
    this.triggerFilter();
  }
}
