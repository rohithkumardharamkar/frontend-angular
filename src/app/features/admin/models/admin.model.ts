export interface NGODocument {
  ngo_document_id: string;
  document_id: number;
  verified: boolean;
  created_at: string;
  document_base64: string;
}

export interface NGOData {
  id: string;
  campaign: string;
  organization: string;
  country: string;
  category: string;
  email: string;
  accountStatus: 'Activated' | 'Deactivated';
  emailVerification: 'verified' | 'unverified';
  profileStatus: 'Identified' | 'Pending';
  documents: NGODocument[];
}