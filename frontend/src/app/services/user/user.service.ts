import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {catchError, Observable, of, throwError} from 'rxjs';
import { User } from '../../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<User>('/api/auth/login', { email, password }).pipe(
      catchError(err => {
        if (err.status === 401) {
          // on renvoie null au lieu de laisser l'erreur remonter
          return of(null);
        }
        // pour les autres erreurs, on laisse l'erreur remonter
        return throwError(() => err);
      })
    );
  }

  register(email: string, username: string, password: string): Observable<User> {
    return this.http.post<User>('/api/auth/register', {
      email,
      username,
      password
    });
  }

  searchUsers(term: string) {
    return this.http.get<User[]>(`/api/auth/search?username=${term}`);
  }

  getUserById(id: number) {
    return this.http.get<User>(`/api/auth/${id}`);
  }

}
