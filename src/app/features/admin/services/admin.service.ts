import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NGODocument } from '../models/admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private readonly baseUrl = 'http://127.0.0.1:5000';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/users/login`, {
      user_email: email,
      user_password: password
    });
  }
  

  filterCampaigns(params: HttpParams) {
  return this.http.get(`${this.baseUrl}/campaigns/filter?${ params }`);
}

  getUsers(page: number = 1, perPage: number = 10): Observable<any> {
  const params = new HttpParams()
    .set('page', page.toString())
    .set('per_page', perPage.toString());

  return this.http.get<any>(`${this.baseUrl}/users`, { params });
}


  /** Fetch all campaigns */
  getCampaigns(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/campaigns`);
  }

  /** Fetch all NGOs */
  getNGOs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/ngos`);
  }
getAdminDashboard() {
  return this.http.get<any>(`${this.baseUrl}/ngos/dashboard`);
}

  /** Delete user by email using PATCH */
  deleteUser(email: string): Observable<any> {
    const params = new HttpParams().set('email', email);
    return this.http.patch(`${this.baseUrl}/users/`, {}, { params });
  }

  /** Duplicate function - consider removing if not needed */
 

  /** Blacklist NGO by ID */
  blacklistNgo(id: string): Observable<any> {
    const params = new HttpParams().set('ngo_id', id);
    return this.http.post(`${this.baseUrl}/ngos/blacklist`, {}, { params });
  }
  verifyNgo(id: string) {
        const params = new HttpParams().set('ngo_id', id);

    return this.http.post(`${this.baseUrl}/ngos/verify`, {}, { params });
}


  /** Delete NGO by ID using PATCH */
  deleteNgo(id: string): Observable<any> {
    const params = new HttpParams().set('ngo_id', id);
    return this.http.patch(this.baseUrl, {}, { params });
  }
  /** Fetch campaign reports */
getCampaignReports(): Observable<any> {
  return this.http.get<any>(`${this.baseUrl}/reports`);
}

  /** Delete a campaign */
deleteCampaign(campaignId: string): Observable<any> {
  const params = new HttpParams().set('campaign_id', campaignId);
  return this.http.delete<any>(`${this.baseUrl}/campaigns`, { params });
}




// For updating campaign status
updateCampaignStatus(id: string, status: string) {
  return this.http.patch(`/api/admin/campaigns/${id}/status`, { status });
}


/** Toggle campaign activation */
toggleCampaignStatus(campaignId: string, isActive: boolean): Observable<any> {
  return this.http.patch<any>(`${this.baseUrl}/campaigns/${campaignId}/status`, {
    is_active: isActive
  });
}
/** Get grouped NGO documents */
getGroupedNGODocuments(): Observable<{ [key: string]: NGODocument[] }> {
  return this.http.get<{ [key: string]: NGODocument[] }>(`${this.baseUrl}/ngo_documents`);
}

/** Get NGO details by ID */
getNGODetails(ngoId: string): Observable<any> {
  return this.http.get<any>(`${this.baseUrl}/ngo/${ngoId}`);
}
// In admin.service.ts

/** Fetch all NGO documents */
fetchAllDocuments(): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/ngo_documents`);
}

/** Verify a document by NGO Document ID */
verifyDocumentById(docId: string): Observable<any> {
  const params = new HttpParams().set('ngo_document_id', docId);
  return this.http.patch(`${this.baseUrl}/ngo_documents`, {}, { params });
}

/** Verify a specific document */
verifyNGODocument(documentId: string): Observable<any> {
  return this.http.put<any>(`${this.baseUrl}/ngo_documents/${documentId}/verify`, {});
}

/** Blacklist an NGO by ID */
blacklistNGOById(ngoId: string): Observable<any> {
  return this.http.put<any>(`${this.baseUrl}/ngo/${ngoId}/blacklist`, {});
}

  // Fetch all reports
  fetchReports(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/reports/`);
  }

  // Fetch NGO documents
  fetchDocuments(ngoId: string): Observable<NGODocument[]> {
    return this.http.get<NGODocument[]>(`${this.baseUrl}/ngo_documents?ngo_id=${ngoId}`);
  }
  

  // Verify a document
  verifyDocument(docId: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/verify_document`, {
      ngo_document_id: docId
    });
  }

}
