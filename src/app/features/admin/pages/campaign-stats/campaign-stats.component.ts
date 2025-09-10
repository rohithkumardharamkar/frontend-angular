import { Component, OnInit } from '@angular/core';
import { ChartType, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-campaign-stats',
  templateUrl: './campaign-stats.component.html',
  styleUrls: ['./campaign-stats.component.css']
})
export class CampaignStatsComponent implements OnInit {
  campaigns = [
    { location: 'Delhi', category: 'Health', amount: 50000 },
    { location: 'Mumbai', category: 'Education', amount: 75000 },
    { location: 'Delhi', category: 'Environment', amount: 30000 },
    { location: 'Bangalore', category: 'Health', amount: 60000 },
    { location: 'Chennai', category: 'Education', amount: 40000 },
    { location: 'Mumbai', category: 'Environment', amount: 35000 },
  ];

  locationChartLabels: string[] = [];
  locationChartData: number[] = [];

  categoryChartLabels: string[] = [];
  categoryChartData: number[] = [];

  amountLineChartLabels: string[] = [];
  amountLineChartData: number[] = [];

  ngOnInit() {
    const locationMap = new Map<string, number>();
    const categoryMap = new Map<string, number>();

    this.campaigns.forEach(c => {
      locationMap.set(c.location, (locationMap.get(c.location) || 0) + c.amount);
      categoryMap.set(c.category, (categoryMap.get(c.category) || 0) + c.amount);
    });

    this.locationChartLabels = Array.from(locationMap.keys());
    this.locationChartData = Array.from(locationMap.values());

    this.categoryChartLabels = Array.from(categoryMap.keys());
    this.categoryChartData = Array.from(categoryMap.values());

    this.amountLineChartLabels = this.campaigns.map((_, i) => `Campaign ${i + 1}`);
    this.amountLineChartData = this.campaigns.map(c => c.amount);
  }

  locationChartOptions: ChartOptions = { responsive: true };
  categoryChartType: ChartType = 'pie';
  lineChartType: ChartType = 'line';
}
