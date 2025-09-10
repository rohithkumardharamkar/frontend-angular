import { Injectable } from '@angular/core';
import {jwtDecode} from 'jwt-decode';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  constructor() {}
    getUserRole(): string {
    const token = localStorage.getItem('token');
    if (!token) {
      return '';
    }
    try {
      const decoded: any = jwtDecode(token); 
      return decoded.role || '';
    } catch (error) {
      console.error('Error decoding token:', error);
      return '';
    }
  }
}