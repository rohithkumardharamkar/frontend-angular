import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { logoutUser } from '../../../../store/user.action';

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterOutlet,RouterModule,CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
  constructor(private store:Store,private router:Router){}
    showFullProfile: boolean = false;

    openModal(): void {
    this.showFullProfile = true;
  }

  closeModal(): void {
    this.showFullProfile = false;
  }
 logout(): void {
    localStorage.clear();
    this.store.dispatch(logoutUser());
    this.router.navigate(['/'])
  }
}
