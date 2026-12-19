import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container py-5 text-center">
      <div class="p-5 bg-light rounded-3 shadow-sm">
        <h1 class="display-5 fw-bold mb-3">Welcome to TV Series Explorer</h1>
        <p class="lead text-muted mb-4">
          Browse popular television shows, search by title, filter by genre or rating,
          and explore detailed episode guides powered by the TVmaze API.
        </p>
        <a routerLink="/shows" class="btn btn-primary btn-lg">Explore TV Shows</a>
      </div>
    </div>
  `
})
export class HomeComponent {}
