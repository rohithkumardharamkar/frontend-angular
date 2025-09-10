import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime } from 'rxjs';
import { UsersService } from '../../../../services/users.service';

@Component({
  selector: 'admin-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class AdminUsersComponent implements OnInit {
  private adminService = inject(UsersService);

  users: any[] = [];
  filteredUsers: any[] = [];
  selectedUserDonation: any = null;
  loadingDonation = false;
  isDonationModalOpen = false;

  filters = {
    user_name: '',
    user_email: '',
    user_mobile: '',
    user_city: '',
    user_state: '',
    user_role: '',
    registered: '',
    updated: '',
  };

  searchSubject = new Subject<void>();
  pageSize = 3;
  currentPage = 1;

  ngOnInit(): void {
    this.getUsers();
    this.searchSubject.pipe(debounceTime(300)).subscribe(() => this.applyFilters());
  }

  // --- Users ---
  getUsers(): void {
    this.adminService.getUsers().subscribe({
      next: (res: any) => {
        this.users = res.users || [];
        this.applyFilters();
      },
      error: () => {
        this.users = [];
        console.error('Failed to fetch users');
      },
    });
  }

  debouncedSearch(): void {
    this.searchSubject.next();
  }

  applyFilters(): void {
    this.filteredUsers = this.users.filter(user => {
      const created = new Date(user.created_at);
      const updated = new Date(user.updated_at);

      return (
        (!this.filters.user_name || user.user_name?.toLowerCase().includes(this.filters.user_name.toLowerCase())) &&
        (!this.filters.user_email || user.user_email?.toLowerCase().includes(this.filters.user_email.toLowerCase())) &&
        (!this.filters.user_mobile || user.user_mobile?.includes(this.filters.user_mobile)) &&
        (!this.filters.user_city || user.user_city?.toLowerCase().includes(this.filters.user_city.toLowerCase())) &&
        (!this.filters.user_state || user.user_state?.toLowerCase().includes(this.filters.user_state.toLowerCase())) &&
        (!this.filters.user_role || user.user_role?.toLowerCase() === this.filters.user_role.toLowerCase()) &&
        (!this.filters.registered || this.matchDateFilter(this.filters.registered, created)) &&
        (!this.filters.updated || this.matchDateFilter(this.filters.updated, updated))
      );
    });
    this.currentPage = 1;
  }

  matchDateFilter(filter: string, date: Date): boolean {
    const now = new Date();
    if (filter === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(now.getDate() - 7);
      return date >= weekAgo;
    } else if (filter === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(now.getMonth() - 1);
      return date >= monthAgo;
    }
    return true;
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN') + ' ' + date.toLocaleTimeString('en-IN');
  }

  // --- Delete ---
  confirmDeleteUser(user_id: string): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.adminService.deleteUser(user_id).subscribe({
        next: () => this.getUsers(),
        error: error => console.error('Error deleting user:', error),
      });
    }
  }

  // --- Pagination ---
  paginatedUsers(): any[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredUsers.slice(start, start + this.pageSize);
  }

  totalPages(): number {
    return Math.ceil(this.filteredUsers.length / this.pageSize);
  }

  totalPagesArray(): number[] {
    return Array(this.totalPages()).fill(0).map((_, i) => i + 1);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage = page;
    }
  }

  // --- Donation Modal ---
  openDonationModal(user_id: string): void {
    this.loadingDonation = true;
    this.selectedUserDonation = null;
    this.isDonationModalOpen = true;

    this.adminService.getUserDonationSummary(user_id).subscribe({
      next: res => {
        this.selectedUserDonation = res[0];
        this.loadingDonation = false;
      },
      error: err => {
        console.error('Error fetching donation summary', err);
        this.loadingDonation = false;
      }
    });
  }

  closeDonationModal(): void {
    this.isDonationModalOpen = false;
  }
}
