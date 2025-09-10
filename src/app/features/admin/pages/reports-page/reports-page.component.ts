import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Report {
  report_id: string;
  campaign_id: string;
  campaign_name: string | null;
  user_id: string;
  user_name: string | null;
  report_summary: string;
  created_at: string;
  updated_at: string | null;
}

@Component({
  selector: 'app-reports-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports-page.component.html',
  styleUrls: ['./reports-page.component.css']
})
export class ReportsPageComponent implements OnInit {
  ngoId!: string;
  reports: Report[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(private http: HttpClient, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ngoId = params['ngo_id'];
      if (this.ngoId) this.fetchReports();
    });
  }

  fetchReports() {
    this.loading = true;
    this.error = '';
    const params = new HttpParams().set('ngo_id', this.ngoId);

    this.http.get<{ reports: Report[] }>('http://127.0.0.1:5000/reports/ngos', { params })
      .subscribe({
        next: res => {
          this.reports = res.reports || [];
          this.loading = false;
        },
        error: err => {
          this.error = err?.error?.message || 'Failed to fetch reports.';
          this.loading = false;
        }
      });
  }
}
