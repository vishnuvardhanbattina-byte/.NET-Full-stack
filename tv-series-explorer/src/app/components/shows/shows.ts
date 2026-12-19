import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Show } from '../../models/show.model';
import { ShowService } from '../../services/show';
import { ShowCardComponent } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [FormsModule, ShowCardComponent],
  templateUrl: './shows.html'
})
export class ShowsComponent implements OnInit {
  private showService = inject(ShowService);

  shows: Show[] = [];
  filteredShows: Show[] = [];
  loading = false;
  error = '';

  searchQuery = '';
  selectedLanguage = '';
  selectedGenre = '';
  selectedRating = '';
  selectedStatus = '';

  languages: string[] = [];
  genres: string[] = [];
  statuses: string[] = [];

  ngOnInit(): void {
    this.loadShows();
  }

  loadShows(): void {
    this.loading = true;
    this.error = '';
    this.showService.getAllShows().subscribe({
      next: (data) => {
        this.shows = data;
        this.extractFilters(data);
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load TV shows. Please try again later.';
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    const query = this.searchQuery.trim();
    if (!query) {
      this.loadShows();
      return;
    }
    this.loading = true;
    this.error = '';
    this.showService.searchShows(query).subscribe({
      next: (data) => {
        this.shows = data;
        this.extractFilters(data);
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = 'Search request failed. Please try again.';
        this.loading = false;
      }
    });
  }

  extractFilters(data: Show[]): void {
    this.languages = [...new Set(data.map((s) => s.language).filter((l): l is string => !!l))].sort();
    this.genres = [...new Set(data.flatMap((s) => s.genres))].sort();
    this.statuses = [...new Set(data.map((s) => s.status).filter(Boolean))].sort();
  }

  applyFilters(): void {
    this.filteredShows = this.shows.filter((show) => {
      const matchLang = !this.selectedLanguage || show.language === this.selectedLanguage;
      const matchGenre = !this.selectedGenre || show.genres.includes(this.selectedGenre);
      const matchStatus = !this.selectedStatus || show.status === this.selectedStatus;
      const minRating = this.selectedRating ? Number(this.selectedRating) : 0;
      const matchRating = !this.selectedRating || (show.rating.average ?? 0) >= minRating;
      return matchLang && matchGenre && matchStatus && matchRating;
    });
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedRating = '';
    this.selectedStatus = '';
    this.loadShows();
  }
}
