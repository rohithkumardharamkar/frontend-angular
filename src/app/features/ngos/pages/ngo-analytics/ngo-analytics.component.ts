import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { DashboardGraphsComponent } from "../../../admin/pages/dashboard-graphs/dashboard-graphs.component";

interface TopDonor {
  user_id: string;
  user_name: string;
  total_donated: number;
}

interface DashboardResponse {
  ngo_id?: string;
  ngo_name?: string;
  ngo_status?: string;
  total_campaigns?: number;
  active_campaigns?: number;
  total_donations?: number;
  total_donors?: number;
  total_beneficiaries?: number;
  top_campaign?: { name: string; total_donations: number };
  pending_approvals?: number;

  total_ngos?: number;
  active_ngos?: number;
  pending_ngos?: number;
  total_campaigns_all?: number;
  active_campaigns_all?: number;
  total_donations_all?: number;
  total_donors_all?: number;
  top_ngo?: { name: string; total_donations: number };
  pending_approvals_all?: number;
  total_beneficiaries_all?: number;
}

interface TopNgo {
  ngo_id: string;
  ngo_name: string;
  total_donations: number;
}

@Component({
  selector: 'app-ngo-analytics',
  templateUrl: './ngo-analytics.component.html',
  styleUrls: ['./ngo-analytics.component.css'],
  imports: [CommonModule, DashboardGraphsComponent]
})
export class NgoAnalyticsComponent implements OnInit {
  dashboard: DashboardResponse | null = null;
  topNgos: TopNgo[] = [];
    topDonors: TopDonor[] = [];  
    
  loading = true;
  error: string | null = null;
  ngoId: string | null = localStorage.getItem('ngo_id') ;
t:any

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadDashboard();
    this.loadTopNgos();
    this.loadTopDonors();
  }

  loadDashboard() {
    this.loading = true;
    this.error = null;

    let url = 'http://localhost:5000/users/cards';
    if (this.ngoId) {
      url += `?ngo_id=${this.ngoId}`;
    }

    this.http.get<DashboardResponse>(url).subscribe({
      next: (res) => {
        this.dashboard = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load dashboard metrics.';
        this.loading = false;
      },
    });
  }

  loadTopNgos() {
    this.http.get<TopNgo[]>('http://localhost:5000/ngos/top').subscribe({
      next: (res) => {
        this.topNgos = res;
        console.log('iiiiiiiiiiii',this.topNgos);
        
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
  loadTopDonors() {
    this.http.get<any>(`http://localhost:5000/ngos/top/donors?ngo_id=${this.ngoId}`)
      .subscribe({
        next: (res) => {
          console.log('L',res);
          console.log(res.length);
          
          this.topDonors = res;
          console.log(this.topDonors.length);
          this.t=this.topDonors.length
          console.log('Top donors', this.topDonors);
        },
        error: (err) => {
          console.error(err);
        },
      });
  }
}
