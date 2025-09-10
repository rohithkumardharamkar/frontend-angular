import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { logoutUser } from '../../../../store/user.action';
import { HttpClientModule } from '@angular/common/http';
import { NgosService } from '../../../../services/ngos.service';

@Component({
  selector: 'app-body',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet, HttpClientModule],
  templateUrl: './ngo_dashboard.html',
  styleUrls: ['./ngo_dashboard.css']
})
export class BodyComponent implements OnInit {
  ngo: any = null;
  loading: boolean = true;
  error: string | null = null;
  showFullProfile: boolean = false;

  constructor(
    private ngosService: NgosService,
    private store: Store<any>,
    private router: Router
  ) {}

  ngOnInit(): void {
    const userData = localStorage.getItem('user_id');
    if (!userData) {
      this.error = 'User not logged in';
      this.loading = false;
      return;
    }

    this.ngosService.getNgoDetails(userData).subscribe({
      next: (response) => {
        console.log(response);
        
        const ngoId = response?.id || response?.items[0]?.ngo_id;
        localStorage.setItem('ngo_id',ngoId)

        if (!ngoId) {
          this.error = 'NGO ID not found';
          this.loading = false;
          return;
        }

        this.ngosService.getNgoById(ngoId).subscribe({
          next: (ngoData) => {
            this.ngo = ngoData.items[0];


            
            this.loading = false;
            console.log('NGO Details:', this.ngo);
          },
          error: (err) => {
            this.error = 'Failed to fetch NGO details';
            this.loading = false;
            console.error(err);
          }
        });
      },
      error: (err) => {
        this.error = 'Failed to fetch NGO ID';
        this.loading = false;
        console.error(err);
      }
    });
  }

  openModal(): void {
    this.showFullProfile = true;
  }

  closeModal(): void {
    this.showFullProfile = false;
  }

  logout(): void {
    localStorage.clear();
    this.store.dispatch(logoutUser());
    this.router.navigate(['/']);
  }
}