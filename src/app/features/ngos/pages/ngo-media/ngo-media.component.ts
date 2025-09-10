import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, Subscription } from 'rxjs';
import { throttleTime } from 'rxjs/operators';
import { NgosService } from '../../../../services/ngos.service';

@Component({
  selector: 'app-ngo-media',
  templateUrl: './ngo-media.component.html',
  styleUrls: ['./ngo-media.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class NgoMediaComponent implements OnInit, OnDestroy {
  showUploadForm = false;
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  mediaList: any[] = [];
  mediaDescription: string = '';
  fileError: string = '';
  ngoId: string | null = localStorage.getItem('ngo_id');

  currentPage = 1;
  totalPages = 1;
  perPage = 3;
  sortBy: 'all' | 'today' | 'week' | 'month' = 'all';
  pagesArray: number[] = [];

  modalOpen = false;
  selectedMedia: any = null;

  private fetchMediaSubject = new Subject<void>();
  private fetchSubscription!: Subscription;

  constructor(private ngosService: NgosService) {}

  ngOnInit(): void {
    this.fetchSubscription = this.fetchMediaSubject
      .pipe(throttleTime(1000))
      .subscribe(() => {
        this._fetchMedia();
      });

    this.triggerFetchMedia();
  }

  ngOnDestroy(): void {
    this.fetchSubscription?.unsubscribe();
  }

  toggleUploadForm(): void {
    this.showUploadForm = !this.showUploadForm;
    this.selectedFile = null;
    this.previewUrl = null;
    this.mediaDescription = '';
    this.fileError = '';
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.fileError = '';

    if (input?.files?.length) {
      const file = input.files[0];

      if (!file.type.startsWith('image/')) {
        this.fileError = 'Only image files are allowed.';
        this.selectedFile = null;
        this.previewUrl = null;
        return;
      }

      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => (this.previewUrl = reader.result);
      reader.readAsDataURL(file);
    }
  }

  submitMedia(): void {
    if (!this.selectedFile || !this.ngoId || !this.mediaDescription.trim()) {
      alert('Please provide a valid image file and description.');
      return;
    }

    const formData = new FormData();
    formData.append('media', this.selectedFile);
    formData.append('ngo_id', this.ngoId);
    formData.append('media_description', this.mediaDescription.trim());

    this.ngosService.uploadMedia(formData).subscribe({
      next: () => {
        this.toggleUploadForm();
        this._fetchMedia();
        this.triggerFetchMedia();
      },
      error: (err) => {
        console.error('Upload failed:', err);
        alert('Upload failed. Please try again.');
      },
    });
  }

  triggerFetchMedia(): void {
    this.fetchMediaSubject.next();
  }

  changePage(page: number, event?: Event): void {
    if (event) event.preventDefault();
    if (page < 1 || page > this.totalPages) return;

    this.currentPage = page;
    this.triggerFetchMedia();
  }

  private _fetchMedia(): void {
    if (!this.ngoId) return;

    this.ngosService.getMedia(this.ngoId, this.currentPage, this.perPage, this.sortBy)
      .subscribe({
        next: (res) => {
          this.mediaList = Array.isArray(res.media) ? res.media : [];
          const pagination = res.pagination || {};
          this.currentPage = pagination.current_page || 1;
          this.totalPages = pagination.total_pages || 1;
          this.pagesArray = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        },
        error: (err) => {
          console.error('Error fetching media:', err);
          alert('Failed to load media.');
        }
      });
  }

  // Modal functions
  openModal(media: any): void {
    this.selectedMedia = media;
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
    this.selectedMedia = null;
  }
}
