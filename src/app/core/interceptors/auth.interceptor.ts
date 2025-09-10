// src/app/core/interceptors/auth.interceptor.ts
import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  
  
  const token = localStorage.getItem('token') || 
                localStorage.getItem('authToken') || 
                localStorage.getItem('access_token') ||
                localStorage.getItem('jwt');
  
  
  const authReq = token && token.trim() !== '' && token !== 'null' 
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token.trim()}`,
        },
      })
    : req;
  
  
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error('HTTP Error Details:', {
        status: error.status,
        statusText: error.statusText,
        url: error.url,
        message: error.message,
        error: error.error
      });
      
      if (error.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('authToken');
        localStorage.removeItem('access_token');
        localStorage.removeItem('jwt');
        router.navigate(['/auth/register']);
      }
      
      return throwError(() => error);
    })
  );
};