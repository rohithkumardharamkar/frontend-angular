import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CampaignsService {
  private readonly baseUrl = environment.apiUrl;
  private readonly campaignUrl = `${this.baseUrl}/campaigns`;

  constructor(private http: HttpClient) {}

  getCampaignCountByCategory(): Observable<any> {
    return this.http.get(`${this.campaignUrl}/count-by-category`);
  }
  getCampaignSuccessRate(ngoId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/campaigns/success-rate`, {
      params: new HttpParams().set('ngo_id', ngoId)
    });
  }
    getCampaignsByCategory(ngoId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/campaigns/count-by-category`, {
      params: new HttpParams().set('ngo_id', ngoId)
    });
  }

  getCampaignById(campaignId: string): Observable<any> {
    const params = new HttpParams().set('campaign_id', campaignId);
    return this.http.get<any>(this.campaignUrl, { params });
  }

  updateCampaign(campaignId: string, formData: FormData): Observable<any> {
    return this.http.patch(`${this.campaignUrl}?campaign_id=${campaignId}`, formData);
  }

  getNgoCampaigns(
    ngoId: string,
    page: number,
    searchTerm = '',
    location = '',
    category = ''
  ): Observable<any> {
    let params = new HttpParams()
      .set('ngo_id', ngoId)
      .set('page', page.toString());

    if (searchTerm.trim()) params = params.set('campaign_name', searchTerm.trim());
    if (location) params = params.set('campaign_location', location);
    if (category) params = params.set('campaign_category', category);

    return this.http.get(this.campaignUrl, { params });
  }

  getCampaigns(params: any): Observable<any> {
    let httpParams = new HttpParams()
      .set('page', params.page.toString())
      .set('per_page', params.per_page || '3');

    if (params.search) httpParams = httpParams.set('search', params.search);
    if (params.category) httpParams = httpParams.set('category', params.category);
    if (params.location) httpParams = httpParams.set('location', params.location);
    if (params.status) httpParams = httpParams.set('is_active', params.status);

    return this.http.get<any>(`${this.campaignUrl}/filter`, { params: httpParams });
  }

  getAllCampaigns(): Observable<any[]> {
    return this.http.get<any[]>(this.campaignUrl);
  }

  filterCampaigns(params: HttpParams): Observable<any> {
    return this.http.get(`${this.campaignUrl}/filter`, { params });
  }

  getCampaignReports(): Observable<any> {
    return this.http.get(`${this.baseUrl}/reports`);
  }

  createCampaign(formData: FormData): Observable<any> {
    return this.http.post(this.campaignUrl, formData);
  }

  deleteCampaign(campaignId: string): Observable<any> {
    const params = new HttpParams().set('campaign_id', campaignId);
    return this.http.delete(this.campaignUrl, { params });
  }

  updateCampaignStatus(id: string, status: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/admin/campaigns/${id}/status`, { status });
  }

  toggleCampaignStatus(campaignId: string, isActive: boolean): Observable<any> {
    return this.http.patch(`${this.campaignUrl}/${campaignId}/status`, { is_active: isActive });
  }
}
