import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgosService } from '../../../../services/ngos.service';

@Component({
  selector: 'ngo-admin-app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  standalone: true,
  imports: [CommonModule],
})
export class NGODashboardComponent implements OnInit {
  userId: string = '30ae6873-8025-496e-ae88-d004959475c0';
  dashboardData: any = {};
  loading = true;
  error = '';

  constructor(private ngosService: NgosService) {}

  ngOnInit(): void {
    this.ngosService.getDashboardData(this.userId).subscribe({
      next: (res) => {
        this.dashboardData = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load dashboard data';
        this.loading = false;
      },
    });
  }
}
