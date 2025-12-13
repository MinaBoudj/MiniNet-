import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../services/post/post.service';
import { FollowerService } from '../../services/follower/follower.service';
import { UserService } from '../../services/user/user.service';
import { Post } from '../../models/post.model';
import { User } from '../../models/user.model';
import { isPlatformBrowser } from '@angular/common';
import { Inject, PLATFORM_ID, HostListener, ElementRef } from '@angular/core';
import {FollowersComponent} from "../followers/followers.component";


interface FeedPostView {
  id: number;
  userId: number;
  author: string;
  avatarUrl: string;
  timeAgo: string;
  imageUrl?: string;
  caption: string;
  likes: number;
  liked: boolean;
}

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, FollowersComponent],
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.css']
})
export class FeedComponent implements OnInit {

  posts: FeedPostView[] = [];
  followingIds = new Set<number>();

  currentUserName = '';
  currentUserAvatarUrl = '';
  currentUserId!: number;

  newPostContent = '';
  newPostImageUrl = '';
  isPosting = false;
  isLoadingPosts = false;

  // recherche d'utilisateurs
  searchTerm = '';
  searchResults: User[] = [];
  isSearching = false;
  showSearchResults = false;

  constructor(
    private postService: PostService,
    private followerService: FollowerService,
    private userService: UserService,
    private router: Router,
    private elementRef: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}


  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const userJson = localStorage.getItem('USER');
    if (!userJson) {
      this.router.navigate(['/login']);
      return;
    }

    const user: User = JSON.parse(userJson);
    this.currentUserId = user.id;
    this.currentUserName = user.username;
    this.currentUserAvatarUrl = `https://i.pravatar.cc/150?u=${user.id}`;

    this.followerService.listFollowing(this.currentUserId).subscribe(ids => {
      this.followingIds = new Set(ids);
    });

    this.loadPosts();
  }

  loadPosts(): void {
    this.isLoadingPosts = true;
    this.postService.getFollowersPosts(this.currentUserId).subscribe({
      next: (backendPosts: Post[]) => {
        this.posts = backendPosts.map(p => this.mapPostToView(p));
        this.isLoadingPosts = false;
      },
      error: err => {
        console.error('Erreur lors du chargement des posts :', err);
        this.isLoadingPosts = false;
      }
    });
  }

  isFollowing(userId: number): boolean {
    return this.followingIds.has(userId);
  }

  createPost(): void {
    if (!this.newPostContent.trim()) return;

    this.isPosting = true;
    this.postService.createPost(
      this.currentUserId,
      this.newPostContent,
      this.newPostImageUrl || undefined
    ).subscribe({
      next: (created: Post) => {
        this.posts.unshift(this.mapPostToView(created));
        this.newPostContent = '';
        this.newPostImageUrl = '';
        this.isPosting = false;
      },
      error: err => {
        console.error('Erreur création post :', err);
        this.isPosting = false;
        alert('Erreur lors de la publication du post.');
      }
    });
  }

  toggleLike(post: FeedPostView): void {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
  }

  // appelé à chaque changement dans la barre de recherche
  onSearchChange(value: string): void {
    this.searchTerm = value;

    if (!value || value.trim().length < 2) {
      this.searchResults = [];
      this.showSearchResults = false;
      return;
    }

    this.isSearching = true;
    this.showSearchResults = true;

    this.userService.searchUsers(value.trim()).subscribe({
      next: users => {
        // on enlève soi-même des résultats
        this.searchResults = users.filter(u => u.id !== this.currentUserId);
        this.isSearching = false;
      },
      error: err => {
        console.error('Erreur recherche utilisateurs :', err);
        this.isSearching = false;
        this.searchResults = [];
      }
    });
  }

  followUser(user: User): void {
    this.followerService.addFollower(this.currentUserId, user.id).subscribe({
      next: followed => {
        if (!followed) {
          alert("Vous suivez déjà cet utilisateur.");
          return;
        }
        alert(`Vous suivez maintenant ${user.username}`);
        this.loadPosts();
      }
    });
  }

  logout(): void {
    localStorage.removeItem('USER');
    this.router.navigate(['/login']);
  }

  private mapPostToView(p: Post): FeedPostView {
    return {
      id: p.id,
      userId: p.userId,
      author: 'Utilisateur ' + p.userId, // tu pourras appeler /api/users/{id} si tu veux le vrai username
      avatarUrl: `https://i.pravatar.cc/150?u=${p.userId}`,
      timeAgo: this.computeTimeAgo(p.createdAt),
      imageUrl: p.imageUrl || undefined,
      caption: p.content,
      likes: 0,
      liked: false
    };
  }

  private computeTimeAgo(createdAt: number): string {
    if (!createdAt) return '';
    const diffMs = Date.now() - createdAt;
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return 'à l’instant';
    if (diffMin < 60) return `il y a ${diffMin} min`;
    const diffH = Math.floor(diffMin / 60);
    if (diffH < 24) return `il y a ${diffH} h`;
    const diffJ = Math.floor(diffH / 24);
    return `il y a ${diffJ} j`;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    const searchInputClicked = (event.target as HTMLElement).classList.contains('search-input');

    // Si on clique hors de la zone de recherche → fermer les résultats
    if (!clickedInside || !searchInputClicked) {
      this.showSearchResults = false;
    }
  }

}
