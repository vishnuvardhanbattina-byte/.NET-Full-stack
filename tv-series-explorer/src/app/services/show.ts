import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Episode, SearchResult, Show } from '../models/show.model';

@Injectable({ providedIn: 'root' })
export class ShowService {
  private http = inject(HttpClient);
  private baseUrl = 'https://api.tvmaze.com';

  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.baseUrl}/shows?page=0`);
  }

  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.baseUrl}/shows/${id}`);
  }

  searchShows(name: string): Observable<Show[]> {
    return this.http
      .get<SearchResult[]>(`${this.baseUrl}/search/shows?q=${encodeURIComponent(name)}`)
      .pipe(map((results) => results.map((r) => r.show)));
  }

  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(`${this.baseUrl}/shows/${id}/episodes`);
  }
}
