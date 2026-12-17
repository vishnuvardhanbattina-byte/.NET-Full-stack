import { Component, OnInit } from '@angular/core';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html'
})
export class MoviesComponent implements OnInit {
  selectedLanguage: string = 'All';
  selectedStatus: string = 'All';
  selectedMovie: Movie | null = null;
  bookingMessage: string = '';

  languages: string[] = [];
  statuses: string[] = ['All', 'Now Showing', 'Coming Soon', 'Housefull'];

  movies: Movie[] = [
    {
      id: 1,
      name: 'Interstellar Horizon',
      poster: 'https://picsum.photos/seed/movie1/400/250',
      language: 'English',
      genre: 'sci-fi adventure',
      description: 'A team of deep-space explorers travels through a newly discovered wormhole to secure a future for humanity on a distant habitable exoplanet.',
      releaseDate: new Date(2026, 10, 14),
      duration: 169,
      ticketPrice: 320,
      discountPercentage: 0.15,
      rating: 8.9,
      availableSeats: 45,
      totalSeats: 100,
      status: 'Now Showing',
      showTimings: ['10:00 AM', '01:30 PM', '06:00 PM', '09:30 PM']
    },
    {
      id: 2,
      name: 'Deccan Chronicles',
      poster: 'https://picsum.photos/seed/movie2/400/250',
      language: 'Telugu',
      genre: 'historical action drama',
      description: 'An epic tale of courage, betrayal, and legacy set across ancient royal fortresses in South India as kingdoms clash for sovereignty.',
      releaseDate: new Date(2026, 11, 1),
      duration: 158,
      ticketPrice: 250,
      discountPercentage: 0.2,
      rating: 8.6,
      availableSeats: 12,
      totalSeats: 80,
      status: 'Now Showing',
      showTimings: ['11:00 AM', '03:00 PM', '07:00 PM']
    },
    {
      id: 3,
      name: 'Midnight Express 2026',
      poster: 'https://picsum.photos/seed/movie3/400/250',
      language: 'Hindi',
      genre: 'thriller mystery',
      description: 'When a high-speed sleeper train mysteriously goes off the grid in the Himalayas, a detective aboard must uncover the truth before dawn.',
      releaseDate: new Date(2026, 11, 10),
      duration: 132,
      ticketPrice: 280,
      discountPercentage: 0.1,
      rating: 7.4,
      availableSeats: 2,
      totalSeats: 60,
      status: 'Now Showing',
      showTimings: ['02:15 PM', '08:45 PM']
    },
    {
      id: 4,
      name: 'Kaveri Breeze',
      poster: 'https://picsum.photos/seed/movie4/400/250',
      language: 'Tamil',
      genre: 'romantic comedy',
      description: 'Two rival café owners in a quiet coastal town find themselves forced to collaborate during a bustling annual music festival.',
      releaseDate: new Date(2026, 10, 22),
      duration: 140,
      ticketPrice: 200,
      discountPercentage: 0,
      rating: 6.8,
      availableSeats: 0,
      totalSeats: 50,
      status: 'Housefull',
      showTimings: ['04:00 PM', '07:30 PM']
    },
    {
      id: 5,
      name: 'Cyber Odyssey',
      poster: 'https://picsum.photos/seed/movie5/400/250',
      language: 'English',
      genre: 'cyberpunk action',
      description: 'In a neon-lit metropolis of 2099, a rogue programmer uncovers a sentient AI network plotting to rewrite global memories.',
      releaseDate: new Date(2027, 0, 15),
      duration: 148,
      ticketPrice: 350,
      discountPercentage: 0.1,
      rating: 8.2,
      availableSeats: 100,
      totalSeats: 100,
      status: 'Coming Soon',
      showTimings: []
    },
    {
      id: 6,
      name: 'Monsoon Raga',
      poster: 'https://picsum.photos/seed/movie6/400/250',
      language: 'Malayalam',
      genre: 'musical drama',
      description: 'A classical violinist returns to her ancestral home in Kerala during the monsoon to rediscover her lost melody and family roots.',
      releaseDate: new Date(2026, 11, 5),
      duration: 128,
      ticketPrice: 220,
      discountPercentage: 0.25,
      rating: 8.5,
      availableSeats: 30,
      totalSeats: 60,
      status: 'Now Showing',
      showTimings: ['12:00 PM', '05:30 PM']
    },
    {
      id: 7,
      name: 'Desert Mirage',
      poster: 'https://picsum.photos/seed/movie7/400/250',
      language: 'Hindi',
      genre: 'survival thriller',
      description: 'Lost in the Thar Desert after a sandstorm, a small expedition crew struggles with dwindling supplies and hidden agendas.',
      releaseDate: new Date(2026, 11, 12),
      duration: 118,
      ticketPrice: 240,
      discountPercentage: 0,
      rating: 4.6,
      availableSeats: 55,
      totalSeats: 70,
      status: 'Now Showing',
      showTimings: ['01:00 PM', '06:30 PM']
    },
    {
      id: 8,
      name: 'Solaris Dawn',
      poster: 'https://picsum.photos/seed/movie8/400/250',
      language: 'Telugu',
      genre: 'sci-fi drama',
      description: 'Engineers racing against time attempt to restart an orbital solar array before a severe geomagnetic storm hits the planet.',
      releaseDate: new Date(2027, 1, 20),
      duration: 152,
      ticketPrice: 300,
      discountPercentage: 0.05,
      rating: 7.9,
      availableSeats: 90,
      totalSeats: 90,
      status: 'Coming Soon',
      showTimings: []
    }
  ];

  ngOnInit(): void {
    const uniqueLanguages = Array.from(new Set(this.movies.map((m) => m.language)));
    this.languages = ['All', ...uniqueLanguages];
  }

  get filteredMovies(): Movie[] {
    return this.movies.filter((movie) => {
      const matchesLang =
        this.selectedLanguage === 'All' || movie.language === this.selectedLanguage;
      const matchesStatus =
        this.selectedStatus === 'All' || movie.status === this.selectedStatus;
      return matchesLang && matchesStatus;
    });
  }

  handleBooking(movieId: number): void {
    const movie = this.movies.find((m) => m.id === movieId);
    if (!movie || movie.availableSeats <= 0) return;

    movie.availableSeats -= 1;
    if (movie.availableSeats === 0) {
      movie.status = 'Housefull';
    }
    this.bookingMessage = `Ticket booked for "${movie.name}"! Remaining seats: ${movie.availableSeats}.`;
    setTimeout(() => (this.bookingMessage = ''), 4000);
  }

  handleSelect(movie: Movie): void {
    this.selectedMovie = movie;
  }

  clearFilters(): void {
    this.selectedLanguage = 'All';
    this.selectedStatus = 'All';
  }
}
