import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LikesService {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  likeCampaign(campaignId: string, userId: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/likes`, {
      campaign_id: campaignId,
      user_id: userId
    });
  }
}
