import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { NgosService } from '../../../../services/ngos.service';

interface Ngo {
  ngo_id: string;
  ngo_name: string;
  ngo_location: string;
  ngo_blacklisted: boolean;
  is_verified: boolean;
  owner_details?: { user_name: string };
}

@Component({
  selector: 'admins-ngos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ngos.component.html',
  styleUrls: ['./ngos.component.css']
})
export class NgosComponent implements OnInit {
  Math = Math;
  ngos: Ngo[] = [];
  totalItems: number = 0;
  currentPage: number = 1;
  perPage: number = 5;
  searchTerm: string = '';
  locationFilter: string = '';
  blacklistedFilter: string = '';
  loading: boolean = false;

  showModal: boolean = false;
  selectedNgoSummary: any = null;
  theme: 'light' | 'dark' = 'light';

  pages: number[] = [];
  private searchSubject: Subject<string> = new Subject();

  constructor(private adminService: NgosService) {}

  ngOnInit(): void {
    const savedTheme = (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    this.theme = savedTheme;
    document.body.classList.add(this.theme);
    this.loadNgos();

    this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(() => {
      this.currentPage = 1;
      this.loadNgos();
    });
  }

  onSearchChange(value: string) {
    this.searchTerm = value;
    this.searchSubject.next(value);
  }

  onFilterChange() {
    this.currentPage = 1;
    this.loadNgos();
  }

  toggleTheme() {
    document.body.classList.remove(this.theme);
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    document.body.classList.add(this.theme);
    localStorage.setItem('theme', this.theme);
  }

  onPageChange(page: number) {
    const totalPages = Math.ceil(this.totalItems / this.perPage);
    if (page < 1 || page > totalPages) return;
    this.currentPage = page;
    this.loadNgos();
  }

  private generatePages() {
    const totalPages = Math.ceil(this.totalItems / this.perPage);
    this.pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  loadNgos() {
    this.loading = true;
    const params: any = {
      name: this.searchTerm || undefined,
      location: this.locationFilter || undefined,
      is_blacklisted: this.blacklistedFilter || undefined,
      page: this.currentPage,
      per_page: this.perPage
    };

    this.adminService.getNgos(params).subscribe({
      next: (res: any) => {
        this.ngos = res.items;
        this.totalItems = res.total;
        this.generatePages();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.ngos = [];
        this.totalItems = 0;
        this.pages = [];
        this.loading = false;
      }
    });
  }

  deleteNgo(ngo_id: string) {
    if (!confirm('Are you sure you want to delete this NGO?')) return;

    this.adminService.deleteNgo(ngo_id).subscribe({
      next: () => this.loadNgos(),
      error: (err) => console.error(err)
    });
  }

  viewMore(ngo_id: string) {
    this.adminService.getNgoSummary(ngo_id).subscribe({
      next: (res: any) => {
        this.selectedNgoSummary = res;
        this.showModal = true;
      },
      error: (err) => console.error(err)
    });
  }

  closeModal() {
    this.showModal = false;
    this.selectedNgoSummary = null;
  }
}
