// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { BeneficiariesService } from '../../../../services/beneficiaries.service';

// @Component({
//   selector: 'app-beneficiaries-view',
//   templateUrl: './beneficairies.component.html',
//   styleUrls: ['./beneficairies.component.css'],
//   standalone: true,
//   imports: [CommonModule],
// })
// export class BeneficiariesComponent implements OnInit {
//   beneficiaries: any[] = [];
//   loading: boolean = false;
//   error: string = '';

//   private campaignId: string = '01065581-e10e-4c27-9e35-a898e86e4711'; // Example campaign id

//   constructor(private beneficiariesService: BeneficiariesService) {}

//   ngOnInit(): void {
//     this.fetchBeneficiaries();
//   }

//   fetchBeneficiaries(): void {
//     this.loading = true;
//     this.error = '';

//     this.beneficiariesService.getBeneficiaries(this.campaignId).subscribe({
//       next: (data) => {
//         console.log('Data received:', data);
//         this.beneficiaries = data.beneficiaries || [];
//         console.log('Beneficiaries array:', this.beneficiaries);
//         this.loading = false;
//       },
//       error: (err) => {
//         console.error('Error fetching beneficiaries:', err);
//         this.error = 'Failed to load beneficiaries.';
//         this.loading = false;
//       },
//     });
//   }
// }
