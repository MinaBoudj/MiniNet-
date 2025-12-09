import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FollowerService {

  constructor(private http: HttpClient) {}

  addFollower(userId: number, followerId: number): Observable<void> {
    return this.http.post<void>('/api/followers/add', {
      userId,
      followerId
    });
  }

  removeFollower(userId: number, followerId: number): Observable<void> {
    return this.http.post<void>('/api/followers/remove', {
      userId,
      followerId
    });
  }

  listFollowers(userId: number): Observable<number[]> {
    return this.http.get<number[]>(`/api/followers/list/${userId}`);
  }

}
