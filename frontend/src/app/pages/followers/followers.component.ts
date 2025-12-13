import {ChangeDetectionStrategy, Component, Inject, OnInit, PLATFORM_ID, ChangeDetectorRef} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {CommonModule, isPlatformBrowser} from "@angular/common";
import {User} from "../../models/user.model";
import {FollowerService} from "../../services/follower/follower.service";
import {UserService} from "../../services/user/user.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-followers',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './followers.component.html',
  styleUrls: ['./followers.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FollowersComponent implements OnInit {

  currentUser!: User;
  currentAvatar = '';
  currentUsername = '';
  currentEmail = '';

  followers: User[] = [];

  constructor(
    private followerService: FollowerService,
    private userService: UserService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const userJson = localStorage.getItem('USER');
    if (!userJson) {
      return;
    }

    this.currentUser = JSON.parse(userJson);
    this.currentUsername = this.currentUser.username;
    this.currentEmail = this.currentUser.email;
    this.currentAvatar = `https://i.pravatar.cc/150?u=${this.currentUser.id}`;

    this.loadFollowers();
  }

  loadFollowers(): void {
    this.followerService.listFollowing(this.currentUser.id).subscribe({
      next: (ids: number[]) => {
        this.loadUsersFromIds(ids);
      }
    });
  }

  loadUsersFromIds(ids: number[]) {
    this.followers = [];

    ids.forEach(id => {
      this.userService.getUserById(id).subscribe({
        next: user => {
          this.followers = [...this.followers, user];
          this.cdr.markForCheck();
        },
        error: err => console.error("Erreur chargement user", err)
      });
    });
  }

  goToFollowers(): void {
    this.router.navigate(['/followers']);
  }
}
