import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface NGODocument {
  ngo_document_id: string;
  document_id: string;
  verified: boolean;
  document_base64: string;
  document_name?: string;
  document_type?: string;
  upload_date?: string;
  created_at?: string;
}

@Component({
  selector: 'app-my-documents',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ngo-documents.component.html',
  styleUrls: ['./ngo-documents.component.css']
})
export class MyDocumentsComponent implements OnInit {
  documents: NGODocument[] = [];
  loading = false;
  error: string | null = null;
  ngoId = localStorage.getItem('ngo_id');

  // delete modal
  showDeleteModal = false;
  documentToDelete: NGODocument | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadDocuments();
  }

  /** Load NGO Documents */
  loadDocuments(): void {
    this.loading = true;
    this.error = null;

    const url = `http://127.0.0.1:5000/ngo_documents?ngo_id=${this.ngoId}`;
    this.http.get<NGODocument[]>(url).subscribe({
      next: (data) => {
        this.documents = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load documents';
        this.loading = false;
        console.error('Error loading documents:', err);
      }
    });
  }

  /** Download document from base64 */
  downloadDocument(doc: NGODocument): void {
    if (!doc.document_base64) {
      alert('Document data not available');
      return;
    }
    try {
      const byteCharacters = atob(doc.document_base64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);

      const blob = new Blob([byteArray], { type: this.getMimeType(doc) });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      const ext = this.getFileExtension(doc);
      link.href = url;
      link.download = `${doc.document_name || 'document'}_${doc.document_id}.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading document:', error);
      alert('Failed to download document');
    }
  }

  /** Status helpers */
  getStatusText(verified: boolean): string {
    return verified ? 'Verified' : 'Pending Verification';
  }

  getStatusClass(verified: boolean): string {
    return verified ? 'status-verified' : 'status-pending';
  }

  /** Refresh list */
  refreshDocuments(): void {
    this.loadDocuments();
  }

  /** Track by ID */
  trackByDocumentId(index: number, document: NGODocument): string {
    return document.ngo_document_id;
  }

  /** Size calculation from base64 */
  getDocumentSize(base64: string): string {
    if (!base64) return '0 B';
    const bytes = (base64.length * 3) / 4;
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return Math.round(bytes / 1024) + ' KB';
    return Math.round(bytes / 1048576) + ' MB';
  }

  /** Delete confirmation */
  confirmDelete(document: NGODocument): void {
    this.documentToDelete = document;
    this.showDeleteModal = true;
  }

  cancelDelete(): void {
    this.documentToDelete = null;
    this.showDeleteModal = false;
  }

  /** Delete request */
  deleteDocument(): void {
    if (!this.documentToDelete) return;

    const url = `http://127.0.0.1:5000/ngo_documents?ngo_document_id=${this.documentToDelete.ngo_document_id}`;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    this.http.delete(url, { headers }).subscribe({
      next: () => {
        this.showDeleteModal = false;
        this.documentToDelete = null;
        this.refreshDocuments();
      },
      error: (err) => {
        console.error('Error deleting document:', err);
        alert('Failed to delete document');
        this.showDeleteModal = false;
        this.documentToDelete = null;
      }
    });
  }

  /** Detect file type */
  getDocumentType(doc: NGODocument): string {
    if (doc.document_type) return doc.document_type.toUpperCase();

    if (doc.document_name?.includes('.')) {
      return doc.document_name.split('.').pop()?.trim().toUpperCase() || 'UNKNOWN';
    }

    if (doc.document_base64) {
      const header = doc.document_base64.substring(0, 30);
      if (header.startsWith('JVBER')) return 'PDF';
      if (header.startsWith('/9j/')) return 'JPG';
      if (header.startsWith('iVBOR')) return 'PNG';
      if (header.startsWith('UEsDB')) return 'DOCX';
      if (header.startsWith('0M8R')) return 'DOC';
    }
    return 'UNKNOWN';
  }

  /** MIME type */
  getMimeType(doc: NGODocument): string {
    const type = this.getDocumentType(doc).toLowerCase();
    switch (type) {
      case 'pdf': return 'application/pdf';
      case 'jpg':
      case 'jpeg': return 'image/jpeg';
      case 'png': return 'image/png';
      case 'doc': return 'application/msword';
      case 'docx': return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      default: return 'application/octet-stream';
    }
  }

  /** File extension */
  getFileExtension(doc: NGODocument): string {
    return this.getDocumentType(doc).toLowerCase();
  }
}
