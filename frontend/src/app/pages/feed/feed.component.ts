import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';  // pour routerLink

interface Post {
  id: number;
  author: string;
  avatarUrl: string;
  imageUrl: string;
  caption: string;
  timeAgo: string;
  likes: number;
  liked: boolean;
}

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.css']
})
export class FeedComponent {

  posts: Post[] = [
    {
      id: 1,
      author: 'others_mention',
      avatarUrl: 'https://i.pravatar.cc/150?img=32',
      imageUrl: 'https://picsum.photos/600/400?random=1',
      caption: 'اللهم صل وسلم على نبينا محمد 🤍',
      timeAgo: 'il y a 1 jour',
      likes: 773,
      liked: false
    },
    {
      id: 2,
      author: 'nadia',
      avatarUrl: 'https://i.pravatar.cc/150?img=45',
      imageUrl: 'https://picsum.photos/600/400?random=2',
      caption: 'Premier post MiniNet 😎',
      timeAgo: 'il y a 2 heures',
      likes: 120,
      liked: false
    },
    {
      id: 3,
      author: 'others_mention',
      avatarUrl: 'https://i.pravatar.cc/150?img=32',
      imageUrl: 'https://picsum.photos/600/400?random=3',
      caption: 'beautiful day 🤍',
      timeAgo: 'il y a 20 jours',
      likes: 773,
      liked: false
    },
    {
      id: 5,
      author: 'wiame',
      avatarUrl: 'https://i.pravatar.cc/150?img=32',
      imageUrl: 'https://picsum.photos/600/400?random=4',
      caption: 'enjoy 🤍',
      timeAgo: 'il y a 5 minutes',
      likes: 1000,
      liked: false
    }
  ];

  toggleLike(post: Post) {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
  }
}
