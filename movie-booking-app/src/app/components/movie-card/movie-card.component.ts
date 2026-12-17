import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html'
})
export class MovieCardComponent {
  @Input() movie!: Movie;
  @Output() book = new EventEmitter<number>();
  @Output() select = new EventEmitter<Movie>();

  onBookTicket(): void {
    this.book.emit(this.movie.id);
  }

  onSelectMovie(): void {
    this.select.emit(this.movie);
  }

  getBadgeClass(status: string): string {
    switch (status) {
      case 'Now Showing': return 'bg-success';
      case 'Coming Soon': return 'bg-warning text-dark';
      case 'Housefull': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  getRatingColor(rating: number): string {
    if (rating >= 8) return 'green';
    if (rating >= 5) return 'orange';
    return 'red';
  }

  getPriceColor(discount: number): string {
    if (discount >= 0.2) return '#0d6efd';
    if (discount > 0) return '#198754';
    return '#212529';
  }

  getSeatAvailabilityPercent(): number {
    if (this.movie.totalSeats === 0) return 0;
    return Math.round((this.movie.availableSeats / this.movie.totalSeats) * 100);
  }
}
