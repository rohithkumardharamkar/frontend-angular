import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgosService } from '../../../../services/ngos.service';

@Component({
  selector: 'app-document-approve',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './document-approve.component.html',
  styleUrls: ['./document-approve.component.css']
})
export class DocumentApproveComponent implements OnInit {
  ngos: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalPages: number = 0;
  totalRecords: number = 0;
  loading: boolean = false;
  verifyingId: number | null = null;
  errorMessage: string | null = null; // ✅ handles error messages

  constructor(
    private ngosService: NgosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getAllNGOs(this.currentPage);
  }

  getAllNGOs(page: number): void {
    this.loading = true;
    this.errorMessage = null; // reset before API call

    const params = {
      page: page,
      per_page: this.itemsPerPage
    };

    this.ngosService.getNgos(params).subscribe({
      next: (res: any) => {
        this.ngos = res.items || res;
        this.totalRecords = res.total || this.ngos.length;
        this.totalPages = Math.ceil(this.totalRecords / this.itemsPerPage);
        this.currentPage = page;
        this.loading = false;

        if (this.ngos.length === 0) {
          this.errorMessage = 'No NGOs found.';
        }
      },
      error: (err) => {
        console.error('Error fetching NGOs:', err);
        this.loading = false;

        if (err.status === 404) {
          this.errorMessage = 'No documents found.';
          this.ngos = [];
        } else {
          this.errorMessage = 'Failed to fetch NGOs. Please try again.';
        }
      }
    });
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.getAllNGOs(this.currentPage + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.getAllNGOs(this.currentPage - 1);
    }
  }

  viewDocuments(ngoId: number): void {
    this.router.navigate(['/admin/ngodocuments'], { queryParams: { ngo_id: ngoId } });
  }

  verifyNgo(ngo: any): void {
    if (!ngo || !ngo.ngo_id) return;

    this.verifyingId = ngo.ngo_id;
    this.ngosService.verifyNgo(ngo.ngo_id).subscribe({
      next: () => {
        ngo.is_verified = !ngo.is_verified; // toggle UI status
        this.verifyingId = null;
        alert('NGO verification status updated successfully.');
      },
      error: (err) => {
        console.error('Error verifying NGO:', err);
        this.verifyingId = null;
        alert('Failed to update NGO verification.');
      }
    });
  }
}
