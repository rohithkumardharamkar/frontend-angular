import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';
import { NgosService } from '../../../../services/ngos.service';
import { Router } from '@angular/router'; // <-- Import Router

@Component({
  selector: 'app-campaign-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './campaign-reports.component.html',
  styleUrls: ['./campaign-reports.component.css']
})
export class CampaignReportsComponent implements OnInit {
  campaignReports: any[] = [];
  selectedCampaign: any = null;
  loading = true;
  showModal = false;

  constructor(
    private adminService: AdminService,
    private ngoService: NgosService,
    private router: Router // <-- Inject Router
  ) {}

  ngOnInit(): void {
    this.fetchReports();
  }

  fetchReports(): void {
    this.loading = true;
    this.adminService.getCampaignReports().subscribe({
      next: (response) => {
        this.campaignReports = response.campaign_reports || [];
        this.loading = false;
      },
      error: () => {
        alert('Failed to fetch reports.');
        this.loading = false;
      }
    });
  }

  // Navigate to reports page
  viewReports(ngo_id: string): void {
    this.router.navigate(['/admin/reports-page'], { queryParams: { ngo_id } });
  }

  openReportsModal(campaign: any): void {
    this.selectedCampaign = {
      ...campaign,
      reports: campaign.reports || []
    };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  blacklistNGO(ngo_id: string): void {
    if (!confirm('Are you sure you want to blacklist this NGO?')) return;

    this.ngoService.blacklistNGO(ngo_id).subscribe({
      next: () => {
        alert('NGO blacklisted successfully.');
        this.fetchReports();
      },
      error: () => {
        alert('Failed to blacklist NGO.');
      }
    });
  }
}
