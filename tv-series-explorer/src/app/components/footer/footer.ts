import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-dark text-light py-3 mt-5">
      <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center small">
        <span>&copy; 2026 TV Series Explorer. All rights reserved.</span>
        <span>
          Data provided by
          <a href="https://www.tvmaze.com/" target="_blank" rel="noopener" class="text-info">TVmaze API</a>
        </span>
      </div>
    </footer>
  `
})
export class FooterComponent {}
