import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';

// Pages
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { FeedComponent } from './pages/feed/feed.component';
import { FollowersComponent } from './pages/followers/followers.component';
import { CreatePostComponent } from './pages/create-post/create-post.component';
import { MessageComponent } from './pages/message/message.component';


@NgModule({
  declarations: [
    // Pages
    LoginComponent,
    RegisterComponent,
    FeedComponent,
    FollowersComponent,
    CreatePostComponent,
    MessageComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
