interface NGODocument {
  ngo_document_id: string;
  document_id: string;
  verified: boolean;
  document_base64: string;
  document_name?: string;
  document_type?: string;
  upload_date?: string;
}