import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from '../../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(private http: HttpClient) {}

  getFollowersPosts(userId: number): Observable<Post[]> {
    return this.http.get<Post[]>(`/api/posts/followers/${userId}`);
  }

  createPostWithImage(formData: FormData) {
    return this.http.post('/api/posts/create', formData);
  }

}
