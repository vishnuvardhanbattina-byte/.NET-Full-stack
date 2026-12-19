import { RatingStatusPipe } from './../../pipes/show-status-pipe.spec';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Show } from '../../models/show.model';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  selector: 'app-show-card',
  standalone: true,
  imports: [RouterLink, RatingStatusPipe, RuntimeFormatPipe, GenreFormatPipe, ShowStatusPipe],
  template: `
    <div class="card h-100 shadow-sm">
      <img
        [src]="show.image?.medium || 'https://via.placeholder.com/210x295?text=No+Image'"
        [alt]="show.name"
        class="card-img-top"
        style="height: 295px; object-fit: cover;"
      />
      <div class="card-body d-flex flex-column">
        <h5 class="card-title mb-1">{{ show.name }}</h5>
        <p class="text-muted small mb-2">{{ show.language || 'N/A' }} | {{ show.genres | genreFormat }}</p>

        <div class="mb-2 d-flex flex-wrap gap-1">
          <span class="badge bg-warning text-dark">
            {{ show.rating.average ?? 'N/A' }} - {{ show.rating.average | ratingStatus }}
          </span>
          <span class="badge bg-secondary">{{ show.status | showStatus }}</span>
        </div>

        <p class="small text-muted mb-3">
          Runtime: {{ (show.runtime ?? show.averageRuntime) | runtimeFormat }}
        </p>

        <a [routerLink]="['/shows', show.id]" class="btn btn-outline-primary btn-sm mt-auto">
          View Details
        </a>
      </div>
    </div>
  `
})
export class ShowCardComponent {
  @Input({ required: true }) show!: Show;
}
