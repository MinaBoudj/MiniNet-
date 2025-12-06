import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post/post.service';
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.css']
})
export class FeedComponent implements OnInit {

  posts: any[] = [];
  userId!: number;

  constructor(private postService: PostService) {}

  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('USER')!);
    this.userId = user.id;

    this.postService.getFollowersPosts(this.userId).subscribe(data => {
      this.posts = data.map(post => ({
        ...post,
        author: "Utilisateur " + post.userId,
        avatarUrl: "https://i.pravatar.cc/150?u=" + post.userId,
        timeAgo: "il y a 5 min",
        caption: post.content,
        likes: 0,
        liked: false
      }));
    });
  }

  toggleLike(post: any) {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
  }
}
