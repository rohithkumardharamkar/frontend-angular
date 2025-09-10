import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CampaignsService } from '../../../../services/campaigns.service';

@Component({
  selector: 'app-campaign-detail-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './campaign-detail-card.component.html',
  styleUrls: ['./campaign-detail-card.component.css']
})
export class CampaignDetailCardComponent implements OnInit {
  @Input() campaign_id!: string;
  campaign: any = null;
  loading = true;
  error = '';

  constructor(private campaignsService: CampaignsService) {}

  ngOnInit(): void {
    if (this.campaign_id) {
      this.fetchCampaignDetails();
    } else {
      this.error = 'Invalid Campaign ID.';
      this.loading = false;
    }
  }

  fetchCampaignDetails(): void {
    this.campaignsService.getCampaignById(this.campaign_id).subscribe({
      next: (res) => {
        this.campaign = res.r ? res.r[0] : res; // support both array or object
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load campaign data';
        this.loading = false;
      }
    });
  }

  calculateDaysLeft(): number {
    const rawDate = this.campaign?.date;
    if (!rawDate || isNaN(Date.parse(rawDate))) return 0;

    const endDate = new Date(rawDate);
    const today = new Date();
    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays > 0 ? diffDays : 0;
  }
}
