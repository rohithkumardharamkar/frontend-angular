import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import jsPDF from 'jspdf';
import { PaymentsService } from '../../../../services/payments.service';

@Component({
  selector: 'app-donation-receipts',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './donation-receipts.component.html',
  styleUrls: ['./donation-receipts.component.css']
})
export class DonationReceiptsComponent {
  paymentId: string = '';
  loading: boolean = false;
  error: string = '';
  receiptData: any = null;

  constructor(private paymentsService: PaymentsService) {}

  fetchReceipt() {
    if (!this.paymentId.trim()) return;

    this.loading = true;
    this.error = '';
    this.receiptData = null;

    this.paymentsService.getReceipt(this.paymentId).subscribe({
      next: (res) => {
        this.receiptData = res.data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Failed to fetch receipt';
        this.loading = false;
      }
    });
  }

  downloadReceiptPDF() {
    if (!this.receiptData) return;

    const d = this.receiptData;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Donation Receipt", 20, 20);

    doc.setFontSize(12);
    doc.text(`Receipt ID: ${d.payment.id}`, 20, 30);
    doc.text(`Date: ${new Date(d.payment.date).toLocaleString()}`, 20, 38);
    doc.text(`Amount: ₹${d.payment.amount}`, 20, 46);
    doc.text(`Payment Type: ${d.payment.type}`, 20, 54);

    doc.setFontSize(14);
    doc.text("Donor Information", 20, 70);
    doc.setFontSize(12);
    doc.text(`Name: ${d.user.name}`, 20, 78);
    doc.text(`Email: ${d.user.email}`, 20, 86);
    doc.text(`Mobile: ${d.user.mobile}`, 20, 94);
    doc.text(`Gender: ${d.user.gender}`, 20, 102);

    doc.setFontSize(14);
    doc.text("Campaign", 20, 118);
    doc.setFontSize(12);
    doc.text(`Title: ${d.campaign.title}`, 20, 126);
    doc.text(`Goal: ₹${d.campaign.goal}`, 20, 134);
    doc.text(`Location: ${d.campaign.location}`, 20, 142);
    doc.text(`Status: ${d.campaign.status}`, 20, 150);

    doc.setFontSize(14);
    doc.text("NGO", 20, 166);
    doc.setFontSize(12);
    doc.text(`Name: ${d.ngo.name}`, 20, 174);
    doc.text(`Location: ${d.ngo.location}`, 20, 182);
    doc.text(`Status: ${d.ngo.status}`, 20, 190);

    doc.setFontSize(11);
    doc.text("Thank you for supporting our cause.", 20, 210);

    doc.save(`Receipt_${d.payment.id}.pdf`);
  }

  resetForm() {
    this.paymentId = '';
    this.receiptData = null;
    this.error = '';
  }
}
