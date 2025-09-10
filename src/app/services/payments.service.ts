import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PaymentsService {
  private readonly baseUrl = `${environment.apiUrl}/payments`;

  constructor(private http: HttpClient) {}

  makePayment(payload: any): Observable<any> {
    return this.http.post(this.baseUrl, payload);
  }
  getDonationByCampaign(ngoId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/donations/by-campaign`, {
      params: new HttpParams().set('ngo_id', ngoId),
    });
  }
  getDonationsByCampaign(
    campaignId: string,
    page: number,
    pageSize: number
  ): Observable<any> {
    const params = new HttpParams()
      .set('campaign_id', campaignId)
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get(`${this.baseUrl}/campaigns`, { params });
  }
  getDonationssByCampaign(userId: string) {
  return this.http.get(`http://localhost:5000/payments/user-donations?user_id=${userId}`);
}


  getReceipt(paymentId: string): Observable<any> {
    const params = new HttpParams().set('payment_id', paymentId);
    return this.http.get(`${this.baseUrl}/receipts`, { params });
  }
  getBeneficiariesByCampaign(
    campaign_id: string,
    page: number = 1,
    per_page: number = 5
  ): Observable<any> {
    const params = new HttpParams()
      .set('campaign_id', campaign_id)
      .set('page', page.toString())
      .set('per_page', per_page.toString());
    return this.http.get(`${this.baseUrl}/campaigns`, { params });
  }
}
