import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <a class="navbar-brand fw-bold" routerLink="/home">TV Series Explorer</a>
        <div class="navbar-nav ms-auto flex-row gap-3">
          <a class="nav-link" routerLink="/home" routerLinkActive="active">Home</a>
          <a class="nav-link" routerLink="/shows" routerLinkActive="active">TV Shows</a>
        </div>
      </div>
    </nav>
  `
})
export class HeaderComponent {}
