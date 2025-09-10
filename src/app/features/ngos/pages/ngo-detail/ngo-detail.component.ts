import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { NgosService } from '../../../../services/ngos.service';

@Component({
  selector: 'app-ngo-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './ngo-detail.component.html',
  styleUrls: ['./ngo-detail.component.css']
})
export class NgoDetailComponent implements OnInit {
  ngoId!: string;
  ngoData: any = {};
  campaigns: any[] = [];
  trendingCampaigns: any[] = [];
  mediaItems: any[] = [];
  filteredMedia: any[] = [];
  reviews: any[] = [];
  comments: any[] = [];
  newCommentText: string = '';
  isLoading: boolean = true;
  errorMessage: string = '';
  activeTab: string = 'overview';
  isFavorite: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ngosService: NgosService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ngoId = params['ngo_id'];
      if (this.ngoId) {
        this.loadNgoData();
      } else {
        this.errorMessage = 'NGO ID not found.';
        this.isLoading = false;
      }
    });
  }

  loadNgoData(): void {
    this.isLoading = true;

    forkJoin({
      dashboard: this.ngosService.getNgoDashboard(this.ngoId),
      basic: this.ngosService.getNgoById(this.ngoId)
    }).subscribe({
      next: ({ dashboard, basic }) => {
        const basicInfo = basic.items[0]; 
        this.ngoData = {
          name: basicInfo.ngo_name,
          mission: basicInfo.ngo_mission,
          description: basicInfo.ngo_description || 'No description provided',
          photo: basicInfo.ngo_photo ? 'data:image/png;base64,' + basicInfo.ngo_photo : '',
          user_name: basicInfo.owner_details.user_name,
          user_email: basicInfo.owner_details.user_email,
          user_mobile: basicInfo.owner_details.user_mobile,
          reg: basicInfo.owner_details.created_at,
          total_donation_amount: dashboard.total_donations,
          total_active_campaigns: dashboard.total_active_campaigns,
          total_beneficiaries: dashboard.total_beneficiaries,
          rating: dashboard.average_rating
        };

        this.campaigns = dashboard.upcoming_campaigns.map((camp: any) => ({
          id: camp.campaign_id,
          title: camp.campaign_name,
          description: camp.campaign_location,
          days_left: this.calculateDaysLeft(camp.campaign_date),
          urgency: camp.campaign_urgency
        }));

        this.trendingCampaigns = dashboard.trending_campaigns;

        this.mediaItems = [
          { src: 'https://via.placeholder.com/250x180?text=Photo+1', type: 'photos' },
          { src: 'https://via.placeholder.com/250x180?text=Photo+2', type: 'photos' },
          { src: 'https://via.placeholder.com/250x180?text=Video+1', type: 'videos' },
          { src: 'https://via.placeholder.com/250x180?text=Document+1', type: 'documents' }
        ];
        this.filteredMedia = [...this.mediaItems];

        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to fetch NGO details:', err);
        this.errorMessage = 'Failed to load NGO details.';
        this.isLoading = false;
      }
    });
  }

  calculateDaysLeft(endDate: string): number {
    const today = new Date();
    const end = new Date(endDate);
    return Math.max(Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)), 0);
  }

  goToCampaign(campaignId: string): void {
    this.router.navigate(['/details'], { queryParams: { campaign_id: campaignId } });
  }

  selectTab(tab: string): void {
    this.activeTab = tab;
  }

  filterMedia(type: string): void {
    this.filteredMedia = type === 'all'
      ? [...this.mediaItems]
      : this.mediaItems.filter(m => m.type === type);
  }

  addComment(): void {
    if (!this.newCommentText.trim()) return;
    this.comments.push({
      user: 'Guest',
      text: this.newCommentText.trim(),
      date: new Date()
    });
    this.newCommentText = '';
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(amount);
  }
}
