import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class NgosService {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getNgoDashboard(ngoId: string): Observable<any> {
    const params = new HttpParams().set('ngo_id', ngoId);
    return this.http.get<any>(`${this.baseUrl}/ngos/details/ngo`, { params });
  }

  getDashboardData(userId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/ngos/ngo/dashboard`, {
      params: new HttpParams().set('user_id', userId),
    });
  }

  blacklistNgo(id: string): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/ngos/blacklist`,
      {},
      {
        params: new HttpParams().set('ngo_id', id),
      }
    );
  }

  verifyNgo(id: string): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/ngos/verify`,
      {},
      {
        params: new HttpParams().set('ngo_id', id),
      }
    );
  }
  fetchAllDocuments(ngoId: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.baseUrl}/ngo_documents?ngo_id=${ngoId}`
    );
  }

  verifyDocumentById(docId: string): Observable<any> {
    console.log(docId, 'lllllllllllll');

    return this.http.patch(
      `${this.baseUrl}/ngo_documents?ngo_document_id=${docId}`,
      {}
    );
  }

  getNgos(params: any): Observable<any> {
    let httpParams = new HttpParams();
    for (const key in params) {
      if (
        params[key] !== null &&
        params[key] !== undefined &&
        params[key] !== ''
      ) {
        httpParams = httpParams.set(key, params[key]);
      }
    }
    return this.http.get<any>(`${this.baseUrl}/ngos`, { params: httpParams });
  }
  getNgoSummary(ngo_id: string): Observable<any> {
    let params = new HttpParams().set('ngo_id', ngo_id);
    return this.http.get(`${this.baseUrl}/ngos/summary`, { params });
  }
  getNgoDetails(userId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/ngos`, {
      params: new HttpParams().set('user_id', userId),
    });
  }
  blacklistNGO(ngo_id: string) {
    const params = new HttpParams().set('ngo_id', ngo_id);
    return this.http.patch(`${this.baseUrl}/ngos/blacklist`, null, { params });
  }

  getNgoById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/ngos`, {
      params: new HttpParams().set('ngo_id', id),
    });
  }
  getNgoStats(): Observable<any> {
    return this.http.get<{ total_ngos: number; lives_impacted: number }>(
      `${this.baseUrl}/stats`
    );
  }

  updateNgoDetails(formData: FormData): Observable<any> {
    return this.http.patch(`${this.baseUrl}/ngos`, formData);
  }

  deleteNgo(id: string): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/ngos`,
      {},
      {
        params: new HttpParams().set('ngo_id', id),
      }
    );
  }

  registerNgo(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/ngos`, formData);
  }

  uploadMedia(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/ngo_media`, formData);
  }

  reportCampaign(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/reports`, payload);
  }

  getMedia(
    ngoId: string,
    page: number = 1,
    perPage: number = 6,
    sortBy: 'all' | 'today' | 'week' | 'month' = 'all'
  ): Observable<any> {
    const params = new HttpParams()
      .set('ngo_id', ngoId)
      .set('page', page.toString())
      .set('per_page', perPage.toString())
      .set('sort_by', sortBy);

    return this.http.get(`${this.baseUrl}/ngo_media`, { params });
  }

  getDonorsSummary(ngoId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/ngos/donor-summary`, {
      params: new HttpParams().set('ngo_id', ngoId),
    });
  }

  checkFavorite(userId: string, ngoId: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/favorites/check`, {
      user_id: userId,
      ngo_id: ngoId,
    });
  }

  toggleFavorite(userId: string, ngoId: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/favorites/toggle`, {
      user_id: userId,
      ngo_id: ngoId,
    });
  }

  getCampaignsByCategory(ngoId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/ngos/campaigns/count-by-category`, {
      params: new HttpParams().set('ngo_id', ngoId),
    });
  }

  getMonthlyRegistrations(): Observable<any> {
    return this.http.get(`${this.baseUrl}/ngos/registrations/monthly`);
  }

  getDonationsByCampaign(ngoId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/ngos/donations/by-campaign`, {
      params: new HttpParams().set('ngo_id', ngoId),
    });
  }
  getNgoMedia(ngoId: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/ngo_media?ngo_id=${ngoId}`);
  }

  getCampaignSuccessRate(ngoId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}.ngos/campaigns/success-rate`, {
      params: new HttpParams().set('ngo_id', ngoId),
    });
  }
  getNgosByLocation(): Observable<any> {
    return this.http.get(`${this.baseUrl}/ngos/ngos/by-location`);
  }

  getNgosVerificationStatus(): Observable<any> {
    return this.http.get(`${this.baseUrl}/ngos/ngos/verification-status`);
  }
}
