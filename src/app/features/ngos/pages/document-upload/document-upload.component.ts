import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { MyDocumentsComponent } from '../ngo-documents/ngo-documents.component';

@Component({
  selector: 'app-document-upload',
  standalone: true,
  templateUrl: './document-upload.component.html',
  styleUrls: ['./document-upload.component.css'],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    RouterModule,
    MyDocumentsComponent
  ]
})
export class DocumentUploadComponent implements OnInit {
  id: string | null = localStorage.getItem('ngo_id');
  selectedFile: File | null = null;
  selectedFileName: string = '';
  selectedFileType: string = '';
  selectedDocumentType: string = '';
  comment: string = '';
  documents: { document_id: string; document_name: string }[] = [];

  showUploadForm = false;
  showSuccessModal = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchDocuments();
  }

  toggleUploadForm(): void {
    this.showUploadForm = !this.showUploadForm;
  }

  fetchDocuments(): void {
    this.http.get<any[]>('http://127.0.0.1:5000/documents').subscribe({
      next: (data) => {
        this.documents = data || [];
      },
      error: (error) => {
        console.error('Failed to fetch document types:', error);
        alert('Unable to load document types. Please try again later.');
      }
    });
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      if (!this.isValidFileType(file)) {
        alert('Invalid file type. Allowed: PDF, DOC, DOCX, PNG, JPG, JPEG.');
        input.value = '';
        return;
      }

      if (!this.isValidFileSize(file)) {
        alert('File too large. Maximum allowed size is 5MB.');
        input.value = '';
        return;
      }

      this.selectedFile = file;
      this.selectedFileName = file.name;

      const extension = file.name.split('.').pop()?.toUpperCase();
      this.selectedFileType = extension ? extension : file.type;
    }
  }

  onSubmit(): void {
    if (!this.selectedFile || !this.selectedDocumentType || !this.id) {
      alert('Please complete all required fields.');
      return;
    }

    const formData = new FormData();
    formData.append('file', this.selectedFile);
    formData.append('document_id', this.selectedDocumentType);
    formData.append('ngo_id', this.id);
    formData.append('comment', this.comment);

    this.http.post('http://127.0.0.1:5000/ngo_documents', formData).subscribe({
      next: () => {
        this.resetForm();
        this.toggleUploadForm();
        this.showSuccessModal = true;
      },
      error: (err) => {
        console.error('Upload failed:', err);
        alert('Upload failed. Please try again.');
      }
    });
  }

  onCancel(): void {
    this.resetForm();
    this.showUploadForm = false;
  }

  closeModal(): void {
    this.showSuccessModal = false;
  }

  private resetForm(): void {
    this.selectedFile = null;
    this.selectedFileName = '';
    this.selectedFileType = '';
    this.selectedDocumentType = '';
    this.comment = '';
    const input = document.getElementById('document') as HTMLInputElement;
    if (input) input.value = '';
  }

  private isValidFileType(file: File): boolean {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/jpg',
      'image/png'
    ];
    return allowedTypes.includes(file.type);
  }

  private isValidFileSize(file: File): boolean {
    const maxSize = 5 * 1024 * 1024; // 5MB
    return file.size <= maxSize;
  }
}
