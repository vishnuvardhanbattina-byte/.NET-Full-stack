
import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Episode } from '../../models/show.model';
import { ShowService } from '../../services/show';
import { RuntimeFormatPipe } from './../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [RouterLink, FormsModule, DatePipe,RuntimeFormatPipe, ShortDescriptionPipe],
  template: `
    <div class="container py-4">
      <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h2 class="mb-0">Episodes</h2>
        <div class="d-flex gap-2 align-items-center">
          <select class="form-select form-select-sm" style="width: auto;" [(ngModel)]="selectedSeason" (change)="filterBySeason()">
            <option value="">All Seasons</option>
            @for (season of seasons; track season) {
              <option [value]="season">Season {{ season }}</option>
            }
          </select>
          <a [routerLink]="['/shows', showId]" class="btn btn-outline-secondary btn-sm">
            &larr; Back to Show Details
          </a>
        </div>
      </div>

      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-primary" role="status"></div>
        </div>
      } @else if (error) {
        <div class="alert alert-danger">{{ error }}</div>
      } @else if (filteredEpisodes.length === 0) {
        <div class="alert alert-info">No Episodes Found</div>
      } @else {
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          @for (ep of filteredEpisodes; track ep.id) {
            <div class="col">
              <div class="card h-100 shadow-sm">
                <img
                  [src]="ep.image?.medium || 'https://via.placeholder.com/300x170?text=No+Image'"
                  [alt]="ep.name"
                  class="card-img-top"
                  style="height: 170px; object-fit: cover;"
                />
                <div class="card-body">
                  <span class="badge bg-primary mb-2">S{{ ep.season }} E{{ ep.number }}</span>
                  <h5 class="card-title">{{ ep.name }}</h5>
                  <p class="text-muted small mb-2">
                    {{ ep.runtime | runtimeFormat }} |
                    {{ ep.airdate ? (ep.airdate | date:'mediumDate') : 'TBA' }}
                  </p>
                  <p class="card-text small">{{ ep.summary | shortDescription:120 }}</p>
                </div>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `
})
export class EpisodesComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  showId = 0;
  episodes: Episode[] = [];
  filteredEpisodes: Episode[] = [];
  seasons: number[] = [];
  selectedSeason = '';
  loading = true;
  error = '';

  ngOnInit(): void {
    this.showId = Number(this.route.snapshot.paramMap.get('id'));
    this.showService.getEpisodesByShowId(this.showId).subscribe({
      next: (data) => {
        this.episodes = data;
        this.seasons = [...new Set(data.map((e) => e.season))].sort((a, b) => a - b);
        this.filterBySeason();
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load episodes.';
        this.loading = false;
      }
    });
  }

  filterBySeason(): void {
    this.filteredEpisodes = this.selectedSeason
      ? this.episodes.filter((e) => e.season === Number(this.selectedSeason))
      : this.episodes;
  }
}
