import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-favorite-ngos',
  templateUrl: './favorite-ngos.component.html',
  styleUrls: ['./favorite-ngos.component.css'],
  standalone: true,
  imports: [CommonModule],
})
export class FavoriteNgosComponent implements OnInit {
  favoriteNgos: any[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadFavorites(); // initial fetch
  }

  loadFavorites(): void {
    this.isLoading = true;
    this.errorMessage = '';

    const userId = localStorage.getItem('user_id');
    if (!userId) {
      this.errorMessage = 'User not logged in.';
      this.isLoading = false;
      return;
    }

    const params = new HttpParams().set('user_id', userId);

    this.http.get<any>('http://127.0.0.1:5000/favorites', { params })
      .subscribe({
        next: (response) => {
          this.favoriteNgos = response.favorites || [];
          this.isLoading = false;
        },
        error: (err) => {
          this.errorMessage = 'Failed to load favorite NGOs.';
          this.isLoading = false;
          console.error('Error loading favorites:', err);
        }
      });
  }
}
