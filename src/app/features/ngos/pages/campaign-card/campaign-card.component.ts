import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { debounceTime, throttleTime } from 'rxjs/operators';
import { Router } from '@angular/router';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { fromEvent, Subscription } from 'rxjs';

@Component({
  selector: 'app-campaign-card',
  templateUrl: './campaign-card.component.html',
  styleUrls: ['./campaign-card.component.css'],
  standalone: true,
  imports: [CommonModule, NgFor, NgIf, RouterModule, ReactiveFormsModule]
})
export class CampaignCardComponent implements OnInit, OnDestroy {
  @Input() campaigns!: any[];
  @Input() user!: any;

  categories: string[] = [
    'Education', 'Medical', 'Women & Girls', 'Animals', 'Creative',
    'Food & Hunger', 'Environment', 'Children', 'Memorial',
    'Community Development', 'Others'
  ];

  locations: string[] = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad',
    'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'
  ];

  t = localStorage.getItem('user_id');
  user_data: any[] = [];
  c_d: string | undefined = '';
  user_id: string = '';

  filterForm!: FormGroup;
  paymentForm!: FormGroup;
  reportForm!: FormGroup;

  isLoading = false;
  loadingMore = false;

  currentPage = 1;
  totalPages = 1;
  paginationInfo: any = {};

  showModal = false;
  showConfirmModal = false;
  showSuccessModal = false;
  showReportModal = false;
  showReportSuccessModal = false;

  selectedCampaign: any | null = null;
  selectedAmount = 0;
  selectedReportedCampaign: any | null = null;

  private scrollSub!: Subscription;

  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    console.log(this.t);
    this.c_d = this.user?.user_role;
    console.log(this.c_d);

    this.initForms();
    this.fetchData(false);

    this.scrollSub = fromEvent(window, 'scroll')
      .pipe(throttleTime(250))
      .subscribe(() => this.checkScroll());
  }

  ngOnDestroy(): void {
    if (this.scrollSub) this.scrollSub.unsubscribe();
  }

  private initForms(): void {
    const defaultFilters = {
      search: '',
      category: 'All',
      location: 'All',
      status: 'Active'
    };

    this.filterForm = this.fb.group({
      search: [defaultFilters.search],
      category: [defaultFilters.category],
      location: [defaultFilters.location],
      status: [defaultFilters.status]
    });

    this.paymentForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(1)]],
      paymentType: ['UPI', Validators.required]
    });

    this.reportForm = this.fb.group({
      reason: ['Spam', Validators.required],
      description: ['', Validators.required]
    });

    // Listen for filter changes
    this.filterForm.valueChanges.pipe(debounceTime(300)).subscribe(() => {
      this.currentPage = 1;
      this.user_data = [];
      this.fetchData(false);
    });
  }

  fetchData(append: boolean): void {
    const { search, category, location, status } = this.filterForm?.value || {};
    let params = new HttpParams()
      .set('page', this.currentPage.toString())
      .set('per_page', '3');

    if (search) params = params.set('search', search);
    if (category && category !== 'All') params = params.set('category', category);
    if (location && location !== 'All') params = params.set('location', location);

    if (!append) this.isLoading = true;
    else this.loadingMore = true;

    this.http.get<any>('http://127.0.0.1:5000/campaigns/filter', { params })
      .subscribe({
        next: (response) => {
          this.user_data = append
            ? [...this.user_data, ...(response.data || [])]
            : response.data || [];

          this.paginationInfo = response.pagination || {};
          this.totalPages = this.paginationInfo.pages || 1;
          this.currentPage = this.paginationInfo.current_page || 1;

          this.isLoading = false;
          this.loadingMore = false;
        },
        error: () => {
          if (!append) this.user_data = [];
          this.isLoading = false;
          this.loadingMore = false;
        }
      });
  }

  resetFilters(): void {
    const defaultFilters = {
      search: '',
      category: 'All',
      location: 'All',
      status: 'Active'
    };

    this.filterForm.reset(defaultFilters);
    this.currentPage = 1;
    this.user_data = [];
    this.fetchData(false);
  }

  onPay(campaign: any): void {
    this.selectedCampaign = campaign;
    this.selectedAmount = 0;
    this.paymentForm.reset({ amount: '', paymentType: 'UPI' });
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedCampaign = null;
    this.selectedAmount = 0;
  }

  onSubmit(): void {
    if (this.paymentForm.invalid) return;
    this.selectedAmount = this.paymentForm.get('amount')?.value;
    this.showModal = false;
    this.showConfirmModal = true;
  }

  finalSubmit(): void {
    const payload = {
      user_id: localStorage.getItem('user_id'),
      campaign_id: this.selectedCampaign?.campaign_id,
      ...this.paymentForm.value
    };

    this.http.post('http://127.0.0.1:5000/payments', payload).subscribe({
      next: () => {
        this.showConfirmModal = false;
        this.showSuccessModal = true;
        this.currentPage = 1;
        this.fetchData(false);
      },
      error: () => {
        alert('Payment failed. Please try again.');
        this.showConfirmModal = false;
      }
    });
  }

  closeConfirmModal(): void {
    this.showConfirmModal = false;
  }

  closeSuccessModal(): void {
    this.showSuccessModal = false;
  }

  checkScroll(): void {
    if (this.isLoading || this.loadingMore) return;
    const scrollPosition = window.scrollY + window.innerHeight;
    const threshold = 150;
    const pageHeight = document.documentElement.scrollHeight;

    if (scrollPosition > pageHeight - threshold && this.currentPage < this.totalPages) {
      this.currentPage++;
      this.fetchData(true);
    }
  }

  getProgressPercentage(campaign: any): number {
    const raised = Number(campaign.raised_amount) || 0;
    const target = Number(campaign.goal) || 1;
    return Math.min(Math.round((raised / target) * 100), 100);
  }

  calculateDaysLeft(campaign: any): number {
    if (!campaign || !campaign.campaign_date) return 0;

    const endDate = new Date(campaign.campaign_date);
    const today = new Date();

    endDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diff = endDate.getTime() - today.getTime();
    const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));

    return Math.max(daysLeft, 0);
  }

  truncateText(text: string, maxLength: number = 100): string {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  }

  details(campaignId: any): void {
    if (campaignId) this.router.navigate(['/details'], { queryParams: { campaign_id: campaignId } });
  }
}
