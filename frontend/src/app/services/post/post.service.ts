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

  createPost(userId: number, content: string, imageUrl?: string, linkUrl?: string): Observable<Post> {
    return this.http.post<Post>(`/api/posts/${userId}`, {
      content,
      imageUrl,
      linkUrl
    });
  }
}
