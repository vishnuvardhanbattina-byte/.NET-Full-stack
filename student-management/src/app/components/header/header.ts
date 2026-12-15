import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="navbar">
      <strong>Student Management</strong>
      <nav>
        <a routerLink="/home" routerLinkActive="active">Home</a>
        <a routerLink="/about" routerLinkActive="active">About</a>
        <a routerLink="/students" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Students</a>
        <a routerLink="/students" [queryParams]="{ department: 'CSE' }">CSE</a>
        <a routerLink="/students" [queryParams]="{ department: 'ECE' }">ECE</a>
        <a routerLink="/students" [queryParams]="{ department: 'IT' }">IT</a>
      </nav>
    </header>
  `
})
export class Header {}
