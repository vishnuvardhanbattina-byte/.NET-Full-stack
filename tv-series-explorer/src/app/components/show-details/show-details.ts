import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Show } from '../../models/show.model';
import { ShowService } from '../../services/show';
import { RatingStatusPipe } from '../../pipes/show-status-pipe.spec';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  selector: 'app-show-details',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShortDescriptionPipe,
    ShowStatusPipe
  ],
  template: `
    <div class="container py-4">
      <a routerLink="/shows" class="btn btn-outline-secondary btn-sm mb-3">&larr; Back to Shows</a>

      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-primary" role="status"></div>
        </div>
      } @else if (error) {
        <div class="alert alert-danger">{{ error }}</div>
      } @else if (show) {
        <div class="card shadow-sm">
          <div class="row g-0">
            <div class="col-md-4">
              <img
                [src]="show.image?.original || show.image?.medium || 'https://via.placeholder.com/400x550?text=No+Image'"
                [alt]="show.name"
                class="img-fluid rounded-start h-100"
                style="object-fit: cover;"
              />
            </div>
            <div class="col-md-8">
              <div class="card-body p-4">
                <h2 class="card-title mb-2">{{ show.name }}</h2>
                <div class="mb-3 d-flex flex-wrap gap-2">
                  <span class="badge bg-warning text-dark">
                    {{ show.rating.average ?? 'N/A' }} ({{ show.rating.average | ratingStatus }})
                  </span>
                  <span class="badge bg-info text-dark">{{ show.status | showStatus }}</span>
                </div>

                <p class="card-text">{{ show.summary | shortDescription:500 }}</p>

                <ul class="list-group list-group-flush mb-4">
                  <li class="list-group-item px-0"><strong>Language:</strong> {{ show.language || 'N/A' }}</li>
                  <li class="list-group-item px-0"><strong>Genres:</strong> {{ show.genres | genreFormat }}</li>
                  <li class="list-group-item px-0"><strong>Runtime:</strong> {{ (show.runtime ?? show.averageRuntime) | runtimeFormat }}</li>
                  <li class="list-group-item px-0">
                    <strong>Premiered:</strong>
                    {{ show.premiered ? (show.premiered | date:'mediumDate') : 'N/A' }}
                  </li>
                  <li class="list-group-item px-0">
                    <strong>Official Website:</strong>
                    @if (show.officialSite) {
                      <a [href]="show.officialSite" target="_blank" rel="noopener">{{ show.officialSite }}</a>
                    } @else {
                      N/A
                    }
                  </li>
                </ul>

                <a [routerLink]="['/shows', show.id, 'episodes']" class="btn btn-primary">
                  View Episodes
                </a>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class ShowDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  show: Show | null = null;
  loading = true;
  error = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.showService.getShowById(id).subscribe({
      next: (data) => {
        this.show = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load show details.';
        this.loading = false;
      }
    });
  }
}
