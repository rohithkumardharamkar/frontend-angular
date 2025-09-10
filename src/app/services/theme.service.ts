// src/app/services/theme.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private currentTheme: 'light' | 'dark' = 'light';
  private themeSubject = new BehaviorSubject<'light' | 'dark'>(
    this.currentTheme
  );
  theme$ = this.themeSubject.asObservable();

  constructor() {
    this.initializeTheme();
  }

  initializeTheme(): void {
    const savedTheme = localStorage.getItem('theme');
    this.currentTheme = savedTheme === 'dark' ? 'dark' : 'light';
    document.body.classList.add(this.currentTheme + '-theme');
    this.themeSubject.next(this.currentTheme);
  }

  toggleTheme(): void {
    document.body.classList.remove(this.currentTheme + '-theme');
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    document.body.classList.add(this.currentTheme + '-theme');
    localStorage.setItem('theme', this.currentTheme);
    this.themeSubject.next(this.currentTheme);
  }

  getCurrentTheme(): 'light' | 'dark' {
    return this.currentTheme;
  }
}
