import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { MoviesComponent } from './components/movies/movies';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, MoviesComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}