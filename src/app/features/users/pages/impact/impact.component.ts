import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient, HttpParams } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Payment {
  payment_id: string;
  user_name: string;
  payment_type: string;
  payment_amount: number;
  created_at: string;
}

@Component({
  selector: 'app-impact',
  templateUrl: './impact.component.html',
  styleUrls: ['./impact.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ImpactComponent implements OnInit {
  campaignId: string = '';
  payments: Payment[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    // Use queryParams to reliably get campaign_id
    this.route.queryParams.subscribe(params => {
      const id = params['campaign_id'];

      if (id) {
        this.campaignId = id;
        this.loadPayments();
      } else {
        this.error = 'No campaign_id provided in URL.';
      }
    });
  }

  loadPayments() {
    if (!this.campaignId) return;

    this.loading = true;
    this.error = '';

    const params = new HttpParams().set('campaign_id', this.campaignId);

    this.http.get<any>('http://127.0.0.1:5000/payments/campaigns', { params }).subscribe({
      next: (res) => {
        this.payments = res.data || [];
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error fetching payments.';
        console.error(err);
        this.loading = false;
      },
    });
  }
}
