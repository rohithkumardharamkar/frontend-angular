import { Component, OnInit, ElementRef, HostListener, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../../../services/theme.service';
import { logoutUser } from '../../../../store/user.action';
import { UsersService } from '../../../../services/users.service';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css'],
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule]
})
export class NavBarComponent implements OnInit {
  user_data!: any;
  user_id!: string;
  role!: string;
  menuOpen: boolean = false;
  userProfileDropdownOpen: boolean = false;
  u_data!: any;

  isDarkMode: boolean = false;
  userPhoto: string | null = null;

  @ViewChild('dropdownRef') dropdownRef!: ElementRef;

  constructor(
    private store: Store<any>,
    private router: Router,
    private theme: ThemeService,
    private usersService: UsersService,
    private elRef: ElementRef
  ) {}

  ngOnInit(): void {
    // Subscribe to user data from store
    this.store.select('user').subscribe(data => {
      this.role = data.user_role;
      this.user_data = data.user_role;
      this.u_data = data;
      this.user_id = data.user_id;

      if (this.user_id) {
        this.loadUserPhoto(this.user_id);
      }
    });

    this.theme.initializeTheme();
    this.isDarkMode = this.theme.getCurrentTheme() === 'dark';
  }

  private loadUserPhoto(user_id: string): void {
    this.usersService.getUserProfile(user_id).subscribe({
      next: (res) => {
        const user = res.user_data;
        this.userPhoto = user?.user_profile_photo || null;
      },
      error: (err) => {
        console.error('Error fetching user photo:', err);
        this.userPhoto = null;
      }
    });
  }

  toggleTheme(): void {
    this.theme.toggleTheme();
    this.isDarkMode = this.theme.getCurrentTheme() === 'dark';
  }

  logout(): void {
    localStorage.clear();
    this.store.dispatch(logoutUser());
    this.router.navigate(['/register']);
    this.closeUserProfileDropdown();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleUserProfileDropdown(): void {
    this.userProfileDropdownOpen = !this.userProfileDropdownOpen;
  }

  closeUserProfileDropdown(): void {
    this.userProfileDropdownOpen = false;
  }

  navigateToProfile(): void {
    this.router.navigate(['/profile']);
    this.closeUserProfileDropdown();
  }

  navigateToContributions(): void {
    this.router.navigate(['/donations']);
    this.closeUserProfileDropdown();
  }

  navigateToPreferences(): void {
    this.router.navigate(['/favorites']);
    this.closeUserProfileDropdown();
  }

  navigateToFAQ(): void {
    this.router.navigate(['/faq']);
    this.closeUserProfileDropdown();
  }

  navigateToUserDashboard(): void {
    this.router.navigate(['/userdashboard']);
    this.closeUserProfileDropdown();
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event) {
    if (this.userProfileDropdownOpen && this.dropdownRef) {
      if (!this.dropdownRef.nativeElement.contains(event.target)) {
        this.closeUserProfileDropdown();
      }
    }
  }
}
