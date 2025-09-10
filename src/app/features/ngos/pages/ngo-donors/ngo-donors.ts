// import { CommonModule, NgFor } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { HttpClientModule } from '@angular/common/http';
// import { NgosService } from '../../../../services/ngos.service';

// @Component({
//   selector: 'app-transaction',
//   templateUrl: './ngo-donors.html',
//   styleUrls: ['./ngo-donors.css'],
//   standalone: true,
//   imports: [CommonModule, FormsModule],
// })
// export class TransactionComponent implements OnInit {
//   campaigns: any[] = [];
//   paginatedCampaigns: any[] = [];
//   currentPage = 1;
//   pageSize = 10;
//   totalPages = 0;
//   searchQuery = '';
//   visiblePages: number[] = [];

//   constructor(private campaignService:NgosService) {}

//   ngOnInit() {
//     this.fetchCampaigns();
//   }

//   fetchCampaigns() {
//     this.campaignService.getAllCampaigns().subscribe({
//       next: (response) => {
//         this.campaigns = response;
//         this.totalPages = Math.ceil(this.campaigns.length / this.pageSize);
//         this.updatePagination();
//       },
//       error: (err) => console.error('Error fetching campaigns:', err),
//     });
//   }

//   updatePagination() {
//     const start = (this.currentPage - 1) * this.pageSize;
//     const end = start + this.pageSize;
//     this.paginatedCampaigns = this.campaigns.slice(start, end);

//     const totalVisible = Math.min(5, this.totalPages);
//     this.visiblePages = [];

//     let startPage = Math.max(1, this.currentPage - Math.floor(totalVisible / 2));
//     let endPage = startPage + totalVisible - 1;

//     if (endPage > this.totalPages) {
//       endPage = this.totalPages;
//       startPage = Math.max(1, endPage - totalVisible + 1);
//     }

//     for (let i = startPage; i <= endPage; i++) {
//       this.visiblePages.push(i);
//     }
//   }

//   previousPage() {
//     if (this.currentPage > 1) {
//       this.currentPage--;
//       this.updatePagination();
//     }
//   }

//   nextPage() {
//     if (this.currentPage < this.totalPages) {
//       this.currentPage++;
//       this.updatePagination();
//     }
//   }

//   goToPage(page: number) {
//     if (page >= 1 && page <= this.totalPages) {
//       this.currentPage = page;
//       this.updatePagination();
//     }
//   }

//   onSearch() {
//     const query = this.searchQuery.toLowerCase();

//     const filtered = this.campaigns.filter(campaign =>
//       campaign.campaign_name?.toLowerCase().includes(query) ||
//       campaign.ngo_name?.toLowerCase().includes(query) ||
//       campaign.description?.toLowerCase().includes(query)
//     );

//     this.totalPages = Math.ceil(filtered.length / this.pageSize);
//     this.paginatedCampaigns = filtered.slice(0, this.pageSize);
//     this.currentPage = 1;
//     this.updatePagination();
//   }

//   viewDetails(campaign: any) {
//     console.log('Viewing campaign:', campaign);
//   }
// }
