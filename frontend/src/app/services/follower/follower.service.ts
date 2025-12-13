import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FollowerService {

  constructor(private http: HttpClient) {}

  addFollower(userId: number, followerId: number): Observable<boolean> {
    return this.http
      .post(`/api/followers/add/${userId}/${followerId}`, null, {
        observe: 'response'
      })
      .pipe(
        map(() => true),
        catchError(err => {
          if (err.status === 409) {
            return of(false); // déjà suivi
          }
          return throwError(() => err);
        })
      );
  }

  listFollowing(userId: number): Observable<number[]> {
    return this.http.get<number[]>(`/api/followers/following/${userId}`);
  }

}
