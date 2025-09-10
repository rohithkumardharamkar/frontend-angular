import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BeneficiariesService {
  private readonly beneficiaryUrl = `${environment.apiUrl}/beneficiaries`;

  constructor(private http: HttpClient) {}

  addBeneficiary(data: any): Observable<any> {
    return this.http.post(this.beneficiaryUrl, data);
  }

  getBeneficiariesByCampaign(
    campaignId: string,
    page: number = 1,
    perPage: number = 5
  ): Observable<any> {
    const params = new HttpParams()
      .set('campaign_id', campaignId)
      .set('page', page.toString())
      .set('per_page', perPage.toString());

    return this.http.get<any>(`${this.beneficiaryUrl}/campaign`, { params });
  }

  getReceipt(paymentId: string): Observable<any> {
    const params = new HttpParams().set('payment_id', paymentId);
    return this.http.get(`${this.beneficiaryUrl}/receipts`, { params });
  }
}
