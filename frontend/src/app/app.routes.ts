import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { FeedComponent } from './pages/feed/feed.component';
import { FollowersComponent } from './pages/followers/followers.component';
import {CreatePostComponent} from "./pages/create-post/create-post.component";
import {MessageComponent} from "./pages/message/message.component";

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { path: 'feed', component: FeedComponent },
  { path: 'followers', component: FollowersComponent },
  { path: 'create', component: CreatePostComponent },
  { path: 'messages', component: MessageComponent },
  { path: '**', redirectTo: 'login' }
];
