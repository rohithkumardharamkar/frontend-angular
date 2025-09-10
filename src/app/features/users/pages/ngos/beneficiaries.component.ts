import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, fromEvent } from 'rxjs';
import { debounceTime, takeUntil, throttleTime, finalize } from 'rxjs/operators';
import { NgosService } from '../../../../services/ngos.service';

@Component({
  selector: 'app-beneficiaries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './beneficiaries.component.html',
  styleUrls: ['./beneficiaries.component.css']
})
export class BeneficiariesComponent implements OnInit, OnDestroy {
  data: any[] = [];
  locationList: string[] = [];
  categoryList: string[] = [];

  searchLocation = '';
  searchCategory = '';
  searchName = '';

  isLoading = false;
  hasError = false;
  errorMessage = '';

  currentPage = 1;
  perPage = 4;
  totalItems = 0;
  allDataLoaded = false;

  private filterChange$ = new Subject<void>();
  private destroy$ = new Subject<void>();

  constructor(private ngosService: NgosService, private router: Router) {}

  ngOnInit(): void {
    this.fetchFilters();
    this.loadNGOs(true);

    this.filterChange$
      .pipe(debounceTime(300), takeUntil(this.destroy$))
      .subscribe(() => {
        this.resetData();
        this.loadNGOs(true);
      });

    fromEvent(window, 'scroll')
      .pipe(throttleTime(2000), takeUntil(this.destroy$))
      .subscribe(() => this.onScroll());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  fetchFilters(): void {
    this.ngosService.getNgos({}).subscribe({
      next: res => {
        const ngos = res.items || [];
        const locations = new Set<string>();

        ngos.forEach((ngo: any) => {
          if (ngo.ngo_location) locations.add(ngo.ngo_location.trim());
        });

        this.locationList = Array.from(locations).sort();
      },
      error: () => {
        this.hasError = true;
        this.errorMessage = 'Failed to load filters';
      }
    });
  }

  onFilterChange(): void {
    this.filterChange$.next();
  }

  resetData(): void {
    this.data = [];
    this.currentPage = 1;
    this.allDataLoaded = false;
    this.totalItems = 0;
  }

  loadNGOs(reset: boolean = false): void {
    if (this.isLoading || this.allDataLoaded) return;

    this.isLoading = true;
    this.hasError = false;

    const params: any = {
      page: this.currentPage,
      per_page: this.perPage,
      location: this.searchLocation.trim() || undefined,
      category: this.searchCategory.trim() || undefined,
      name: this.searchName.trim() || undefined
    };

    this.ngosService.getNgos(params)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: res => {
          const items = res.items || [];
          this.data = reset ? items : [...this.data, ...items];
          this.totalItems = res.total || 0;

          if (items.length < this.perPage) this.allDataLoaded = true;
          else this.currentPage++;
        },
        error: () => {
          this.hasError = true;
          this.errorMessage = 'Failed to load NGOs.';
        }
      });
  }

  onScroll(): void {
    const scrollPosition = window.innerHeight + window.scrollY;
    const threshold = document.body.offsetHeight - 200;
    if (scrollPosition >= threshold) this.loadNGOs();
  }

  openDialog(ngo_id: string): void {
    console.log('string');
    console.log(ngo_id);
    
    
    if (ngo_id) {
      this.router.navigate(['/camapignn'], { queryParams: { ngo_id } });
    }
  }
}
