import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-campaign-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './campaign-details.component.html',
  styleUrls: ['./campaign-details.component.css']
})
export class CampaignDetailsComponent implements OnInit {
  activeTab: string = 'about';

  campaignId!: string;
  campaignData: any;
  ngoData: any;
  topDonors: any[] = [];

  userId: string | null = localStorage.getItem("user_id");
  newComment: string = '';
  comments: any[] = [];

  showReportModal: boolean = false;
  reportSummary: string = '';
  reportStatus: 'idle' | 'submitting' | 'reviewing' | 'success' | 'error' = 'idle';
  reportMessage: string = '';

  constructor(private route: ActivatedRoute, private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const id = params['campaign_id'];
      if (id) {
        this.campaignId = id;
        this.fetchCampaignDetails();
        this.fetchComments();
      }
    });
  }

  setActiveTab(tab: string) { this.activeTab = tab; }

  fetchCampaignDetails() {
    this.http.get<any>(`http://127.0.0.1:5000/campaigns?campaign_id=${this.campaignId}`)
      .subscribe({
        next: res => {
          this.campaignData = res.campaign;
          this.ngoData = res.ngo;
          this.fetchTopDonors();
        },
        error: err => console.error('Error fetching campaign details:', err)
      });
  }

  fetchTopDonors() {
    this.http.get<any>(`http://127.0.0.1:5000/payments/topdonors?campaign_id=${this.campaignId}`)
      .subscribe({
        next: res => this.topDonors = res[0]?.top_donors || [],
        error: err => console.error('Error fetching top donors:', err)
      });
  }

  onContribute() { alert('Redirect to payment gateway'); }
  onContact() { alert('Open messaging interface'); }

  formatCurrency(amount: number) {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(amount);
  }

  postComment() {
    if (!this.newComment.trim()) return;
    const payload = { user_id: this.userId, campaign_id: this.campaignId, comment: this.newComment };
    this.http.post('http://127.0.0.1:5000/comments/', payload)
      .subscribe({
        next: () => { 
          this.newComment = '';
          this.fetchComments();
        },
        error: err => console.error('Error posting comment:', err)
      });
  }

  fetchComments() {
    this.http.get<any>(`http://127.0.0.1:5000/comments?campaign_id=${this.campaignId}`)
      .subscribe({
        next: res => this.comments = res.comments || [],
        error: err => console.error('Error fetching comments:', err)
      });
  }

  moveto(ngo_id: string) {
    this.router.navigate(['/ngo-detail'], { queryParams: { ngo_id: this.ngoData.ngo_id } });
  }

  openReportModal() {
    this.reportSummary = '';
    this.reportStatus = 'idle';
    this.reportMessage = '';
    this.showReportModal = true;
  }

  closeReportModal() {
    this.showReportModal = false;
  }

  submitReport() {
    if (!this.reportSummary.trim()) return;

    this.reportStatus = 'submitting';
    const payload = {
      user_id: this.userId,
      campaign_id: this.campaignId,
      report_summary: this.reportSummary
    };

    this.http.post('http://127.0.0.1:5000/reports', payload, { observe: 'response' })
      .subscribe({
        next: res => {
          if (res.status === 200 || res.status === 201) {
            this.reportStatus = 'success';
            this.reportMessage = 'Report submitted successfully.';
          }
          setTimeout(() => this.closeReportModal(), 2000);
        },
        error: (err: HttpErrorResponse) => {
          if (err.status === 409) {
            this.reportStatus = 'reviewing';
            this.reportMessage = 'We are reviewing your report. Please wait.';
          } else {
            this.reportStatus = 'error';
            this.reportMessage = 'Failed to submit report. Please try again.';
          }
        }
      });
  }
}
