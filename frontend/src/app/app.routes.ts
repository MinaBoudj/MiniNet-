import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { FeedComponent } from './pages/feed/feed.component';
// + autres composants si besoin (Home, Forgot…)

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, // optionnel
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'feed', component: FeedComponent },
  // { path: 'forgot', component: ForgotComponent }, etc.
];
