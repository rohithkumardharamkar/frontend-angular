import {
  Component,
  OnInit,
  ElementRef,
  HostListener,
  QueryList,
  ViewChildren
} from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Subject } from 'rxjs';
import { debounceTime, switchMap } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

interface CampaignResponse {
  campaign: {
    campaign_id: string;
    ngo_id: string;
    campaign_name: string;
    target_amount: number;
    raised_amount?: number;
    campaign_photo?: string | null;
    location?: string;
    category?: string;
    campaign_description?: string;
    campaign_date?: string;
    campaign_urgency?: boolean;
    created_at?: string;
    updated_at?: string;
    days_left?: number;
  };
  ngo?: any;
  ngo_owner?: any;
  dropdownOpen?: boolean;
}

@Component({
  selector: 'app-ngo-campaigns',
  templateUrl: './campaigns.component.html',
  styleUrls: ['./campaigns.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink]
})
export class NgoCampaignsComponent implements OnInit {
  campaigns: CampaignResponse[] = [];
  searchTerm = '';
  searchLocation = '';
  searchCategory = '';
  currentPage = 1;
  totalPages = 1;

  locationOptions = ['Telangana', 'Delhi', 'Mumbai', 'Chennai', 'Hyderabad'];
  categoryOptions = ['Health', 'Education', 'Environment', 'Food', 'Others'];

  private searchSubject = new Subject<void>();

  @ViewChildren('dropdownWrapper') dropdownWrappers!: QueryList<ElementRef>;

  /** Loading spinner flag */
  isLoading = false;

  /** Edit modal */
  editForm: Partial<CampaignResponse['campaign']> = {};
  selectedFile: File | null = null;
  selectedFilePreview: string | null = null;
  showEditModal = false;

  /** Delete modal */
  showConfirmDelete = false;
  pendingDeleteId: string | null = null;

  /** Details modal */
  showDetailsModal = false;
  selectedCampaign: CampaignResponse | null = null;

  ngoId: string | null = localStorage.getItem('ngo_id');

  constructor(private http: HttpClient, private elementRef: ElementRef, private router: Router) {}

  ngOnInit(): void {
    this.searchSubject
      .pipe(
        debounceTime(300),
        switchMap(() => {
          this.isLoading = true;
          return this.loadNgoCampaigns();
        })
      )
      .subscribe({
        next: (res: any) => {
          this.campaigns = res.data.map((c: any) => ({ ...c, dropdownOpen: false }));
          this.totalPages = res.pagination?.pages || 1;
          this.currentPage = res.pagination?.current_page || 1;
          this.isLoading = false;
        },
        error: err => {
          console.error('Failed to load campaigns', err);
          this.isLoading = false;
        }
      });

    this.searchSubject.next();
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    let clickedInside = false;
    this.dropdownWrappers?.forEach(wrapper => {
      if (wrapper.nativeElement.contains(target)) clickedInside = true;
    });
    if (!clickedInside) this.campaigns.forEach(c => (c.dropdownOpen = false));
  }

  toggleDropdown(event: MouseEvent, campaign: CampaignResponse) {
    event.stopPropagation();
    this.campaigns.forEach(c => { if (c !== campaign) c.dropdownOpen = false; });
    campaign.dropdownOpen = !campaign.dropdownOpen;
  }

  prevPage() { if (this.currentPage > 1) { this.currentPage--; this.searchSubject.next(); } }
  nextPage() { if (this.currentPage < this.totalPages) { this.currentPage++; this.searchSubject.next(); } }

  onSearchChange() { this.currentPage = 1; this.searchSubject.next(); }
  onLocationChange() { this.currentPage = 1; this.searchSubject.next(); }
  onCategoryChange() { this.currentPage = 1; this.searchSubject.next(); }

  loadNgoCampaigns() {
    let params = new HttpParams().set('ngo_id', String(this.ngoId ?? '')).set('page', String(this.currentPage));
    if (this.searchTerm.trim()) params = params.set('campaign_name', this.searchTerm.trim());
    if (this.searchLocation) params = params.set('campaign_location', this.searchLocation);
    if (this.searchCategory) params = params.set('campaign_category', this.searchCategory);
    return this.http.get('http://127.0.0.1:5000/campaigns', { params });
  }

  confirmDelete(id: string) { this.pendingDeleteId = id; this.showConfirmDelete = true; }
  closeConfirmDelete() { this.showConfirmDelete = false; this.pendingDeleteId = null; }
  deleteCampaignConfirmed() {
    if (!this.pendingDeleteId) return;
    this.isLoading = true;
    this.http.delete(`http://127.0.0.1:5000/campaigns?campaign_id=${this.pendingDeleteId}`).subscribe({
      next: () => { this.closeConfirmDelete(); this.searchSubject.next(); this.isLoading = false; },
      error: err => { console.error('Failed to delete campaign', err); this.closeConfirmDelete(); this.isLoading = false; }
    });
  }

  openEditCampaignModal(campaign: CampaignResponse, event?: Event) {
    event?.stopPropagation();
    this.editForm = { ...campaign.campaign };
    this.selectedFile = null;
    this.selectedFilePreview = campaign.campaign.campaign_photo ? `data:image/png;base64,${campaign.campaign.campaign_photo}` : null;
    this.showEditModal = true;
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = e => this.selectedFilePreview = reader.result as string;
      reader.readAsDataURL(this.selectedFile);
    }
  }
  closeModals() { this.showEditModal = false; this.showDetailsModal = false; }
  submitEdit() {
    if (!this.editForm.campaign_id) return;
    const formData = new FormData();
    if (this.editForm.campaign_name) formData.append('campaign_name', this.editForm.campaign_name);
    if (this.editForm.campaign_description) formData.append('campaign_description', this.editForm.campaign_description);
    if (this.editForm.target_amount != null) formData.append('target_amount', String(this.editForm.target_amount));
    if (this.editForm.location) formData.append('campaign_location', this.editForm.location);
    if (this.editForm.category) formData.append('campaign_category', this.editForm.category);
    if (this.editForm.campaign_date) formData.append('campaign_date', this.editForm.campaign_date);
    if (this.editForm.campaign_urgency != null) formData.append('campaign_urgency', String(this.editForm.campaign_urgency));
    if (this.selectedFile) formData.append('campaign_photo', this.selectedFile);

    this.isLoading = true;
    this.http.patch(`http://127.0.0.1:5000/campaigns?campaign_id=${this.editForm.campaign_id}`, formData)
      .subscribe({ 
        next: () => { this.closeModals(); this.searchSubject.next(); this.isLoading = false; }, 
        error: err => { console.error(err); this.isLoading = false; }
      });
  }

  getProgress(campaign: CampaignResponse): number {
    const raised = Number(campaign.campaign.raised_amount ?? 0);
    const goal = Number(campaign.campaign.target_amount ?? 0);
    return goal ? Math.min(100, Math.max(0, (raised / goal) * 100)) : 0;
  }

  openDetails(campaign: CampaignResponse) { this.selectedCampaign = campaign; this.showDetailsModal = true; }
  goToDonationView(id: string, event?: Event) { event?.stopPropagation(); this.router.navigate(['/donations/view'], { queryParams: { campaign_id: id } }); }
  goToAddBeneficiary(id: string, event?: Event) { event?.stopPropagation(); this.router.navigate(['/ngos/benefit'], { queryParams: { campaign_id: id } }); }
}
