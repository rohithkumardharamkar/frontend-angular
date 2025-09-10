import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { NgosService } from '../../../../services/ngos.service';

@Component({
  selector: 'app-ngo-documents',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ngo-documents.component.html',
  styleUrls: ['./ngo-documents.component.css'],
  providers: [DatePipe]
})
export class NgoDocumentsComponent implements OnInit {
  documents: any[] = [];
  loading = false;
  error = '';
  ngoId!: string;

  constructor(
    private ngosService: NgosService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ngoId = params['ngo_id'];
      if (this.ngoId) {
        this.fetchDocuments(this.ngoId);
      } else {
        this.error = 'No NGO selected.';
      }
    });
  }

  fetchDocuments(ngoId: string): void {
    this.loading = true;
    this.error = '';

    this.ngosService.fetchAllDocuments(ngoId).subscribe({
      next: (res) => {
        console.log(res);
        
        this.documents = res.map((doc: any) => ({
          ...doc,
          verified: doc.verified,
          file_content: doc.document_base64,
          file_type: doc.file_type || 'application/pdf'
        }));
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to fetch documents.';
        this.loading = false;
      }
    });
  }

  viewDocument(doc: any): void {
    const fileBlob = this.base64ToBlob(doc.file_content, doc.file_type);
    const fileUrl = URL.createObjectURL(fileBlob);
    window.open(fileUrl, '_blank');
  }

  downloadDocument(doc: any): void {
    const fileBlob = this.base64ToBlob(doc.file_content, doc.file_type);
    const url = URL.createObjectURL(fileBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = doc.filename || `document_${doc.ngo_document_id}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  }

  verifyDocument(doc: any): void {
    console.log('lll',doc);
    
    if (!doc.ngo_document_id || doc.verified) return;

    this.ngosService.verifyDocumentById(doc.ngo_document_id).subscribe({
      next: () => {
        doc.verified = true;
        alert('Document verified successfully.');
      },
      error: () => {
        alert('Failed to verify document.');
      }
    });
  }

  private base64ToBlob(base64: string, type: string): Blob {
    const binary = atob(base64.replace(/\s/g, ''));
    const buffer = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      buffer[i] = binary.charCodeAt(i);
    }
    return new Blob([buffer], { type });
  }
}
