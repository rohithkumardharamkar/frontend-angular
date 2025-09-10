import { Component, OnInit } from '@angular/core';
import { ChartType, ChartDataset } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { CommonModule } from '@angular/common';
import { NgosService } from '../../../../services/ngos.service';

@Component({
  selector: 'app-dashboard-graphs',
  standalone: true,
  imports: [NgChartsModule, CommonModule],
  templateUrl: './dashboard-graphs.component.html',
  styleUrls: ['./dashboard-graphs.component.css']
})
export class DashboardGraphsComponent implements OnInit {
  id:any;

  // ---------- PIE CHART (Campaigns by Category) ----------
  pieChartType: ChartType = 'pie';
  pieChartLabels: string[] = [];
  pieChartData: number[] = [];

  // ---------- LINE CHART (Monthly Registrations) ----------
  lineChartType: ChartType = 'line';
  lineChartLabels: string[] = [];
  lineChartData: ChartDataset[] = [];

  // ---------- BAR CHART (Donations per Campaign) ----------
  barChartType: ChartType = 'bar';
  barChartLabels: string[] = [];
  barChartData: ChartDataset[] = [];

  // ---------- DOUGHNUT CHART (Campaign Success Rate) ----------
  doughnutChartType: ChartType = 'doughnut';
  doughnutChartLabels: string[] = [];
  doughnutChartData: number[] = [];

  // ---------- BAR CHART (NGO Distribution by Location) ----------
  ngoLocationLabels: string[] = [];
  ngoLocationData: ChartDataset[] = [];

  // ---------- PIE CHART (NGO Verification Status) ----------
  verificationChartType: ChartType = 'pie';
  verificationLabels: string[] = [];
  verificationData: number[] = [];

  constructor(private ngoService: NgosService) {}

  ngOnInit(): void {
    const ngoId :any= localStorage.getItem('ngo_id') ; // fallback to 1 if missing
    this.id=ngoId

    // ✅ Campaigns by category
    this.ngoService.getCampaignsByCategory(ngoId).subscribe({
      next: (res) => {
        console.log(res);
        
        this.pieChartLabels = res.categories;
        this.pieChartData = res.counts;
      },
      error: (err) => console.error('Error loading campaigns by category', err)
    });

    // ✅ Monthly registrations
    this.ngoService.getMonthlyRegistrations().subscribe({
      next: (res) => {
        this.lineChartLabels = res.months;
        this.lineChartData = [
          { data: res.user_registrations, label: 'User Registrations' },
          { data: res.ngo_registrations, label: 'NGO Registrations' }
        ];
      },
      error: (err) => console.error('Error loading monthly registrations', err)
    });

    // ✅ Donations per campaign
    this.ngoService.getDonationsByCampaign(ngoId).subscribe({
      next: (res) => {
        this.barChartLabels = res.campaigns;
        this.barChartData = [
          { data: res.donations, label: 'Donations (₹)' }
        ];
      },
      error: (err) => console.error('Error loading donations by campaign', err)
    });

    // ✅ Campaign success rate
    this.ngoService.getCampaignSuccessRate(ngoId).subscribe({
      next: (res) => {
        this.doughnutChartLabels = res.labels;
        this.doughnutChartData = res.data;
      },
      error: (err) => console.error('Error loading campaign success rate', err)
    });

    // ✅ NGOs by location
    this.ngoService.getNgosByLocation().subscribe({
      next: (res) => {
        this.ngoLocationLabels = res.locations;
        this.ngoLocationData = [
          { data: res.counts, label: 'NGO Count' }
        ];
      },
      error: (err) => console.error('Error loading NGOs by location', err)
    });

    // ✅ NGO verification status
    this.ngoService.getNgosVerificationStatus().subscribe({
      next: (res) => {
        this.verificationLabels = res.labels;
        this.verificationData = res.data;
      },
      error: (err) => console.error('Error loading NGO verification status', err)
    });
  }
}
