import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { User } from '../features/users/models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private readonly apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  getUserDetails(email: string): Observable<User> {
    return this.http
      .get<any>(this.apiUrl, { params: { user_email: email } })
      .pipe(
        map((response) => {
          console.log(response);

          const userData = response?.[0]?.user_data;
          if (!userData) {
            throw new Error('User data not found in response');
          }
          return userData as User;
        }),
        catchError((err) => {
          console.error('Error fetching user details', err);
          return throwError(() => new Error('Failed to fetch user details'));
        })
      );
  }

  registerUser(user: User): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }

  getUserProfile(user_id: string | number): Observable<any> {
    return this.http.get(`${this.apiUrl}?user_id=${user_id}`);
  }

  loginUser(credentials: {
    user_email: string;
    user_password: string;
  }): Observable<any> {
    console.log('this is the credentials', credentials);

    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  getUserByEmail(email: string): Observable<any> {
    console.log('llll', email);

    return this.http.get(`${this.apiUrl}?user_email=${email}`);
  }
  getMonthlyRegistrations(): Observable<any> {
    return this.http.get(`${this.apiUrl}/registrations/monthly`);
  }

  updateUserProfile(userId: number, data: FormData): Observable<any> {
    const params = new HttpParams().set('user_id', userId);
    return this.http.patch(`${this.apiUrl}`, data, { params });
  }

  updateUserPassword(
    userId: number,
    payload: { currentPassword: string; newPassword: string }
  ): Observable<any> {
    return this.http.put(`${this.apiUrl}/${userId}/password`, payload);
  }

  sendOtp(email: string): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/otps`,
      { user_email: email },
      { withCredentials: true }
    );
  }

  changeUserRole(user_id: string): Observable<any> {
    const payload = { user_id };
    return this.http.patch(`${this.apiUrl}/rolechange`, payload);
  }

  verifyOtp(email: string, otp: string): Observable<any> {
    const payload = { user_email: email, entered_otp: otp };
    return this.http.post(`${this.apiUrl}/otp/verify`, payload, {
      withCredentials: true,
    });
  }
  getUserDonations(userId: string): Observable<any> {
    const params = new HttpParams().set('user_id', userId);
    return this.http.get(`${this.apiUrl}/users`, { params });
  }
  deleteUser(user_id: string): Observable<any> {
    const params = new HttpParams().set('user_id', user_id);
    return this.http.delete(this.apiUrl, { params });
  }

  // Get donation summary for a user
  getUserDonationSummary(user_id: string): Observable<any> {
    const params = new HttpParams().set('user_id', user_id);
    return this.http.get<any>(`${this.apiUrl}/donations/summary`, { params });
  }
  getUsers(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
