import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="box">
      <h1>Welcome to Student Management Portal</h1>
      <p>Browse student profiles, filter by department, and view detailed academic records.</p>
      <a routerLink="/students" class="btn">Explore Students</a>
    </div>
  `
})
export class Home {}
