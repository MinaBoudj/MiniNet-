import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConversationService } from '../../services/conversation/conversation.service';
import { MessageService } from '../../services/message/message.service';
import { Conversation } from '../../models/conversation.model';
import { Message } from '../../models/message.model';
import { Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {User} from "../../models/user.model";
import {FollowerService} from "../../services/follower/follower.service";
import {UserService} from "../../services/user/user.service";
import {Router, RouterLink} from "@angular/router";

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.css']
})
export class MessageComponent implements OnInit {

  showNewConvModal = false;
  followingIds = new Set<number>();
  followingUsers: User[] = [];

  searchUser = '';

  conversations: Conversation[] = [];
  messages: Message[] = [];
  selectedConv?: Conversation;

  newMessage = '';
  currentUserId!: number;

  constructor(
    private convService: ConversationService,
    private msgService: MessageService,
    private followerService: FollowerService,
    private userService: UserService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}


  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.currentUserId = JSON.parse(localStorage.getItem('USER')!).id;
      this.loadConversations();
    }
  }

  loadConversations() {
    this.convService.getConversations(this.currentUserId)
      .subscribe(c => this.conversations = c);
  }

  openConversation(c: Conversation) {
    this.selectedConv = c;
    this.msgService.getMessages(c.id)
      .subscribe(m => this.messages = m);
  }

  send() {
    if (!this.selectedConv || !this.newMessage.trim()) return;

    this.msgService.send({
      conversationId: this.selectedConv.id,
      senderId: this.currentUserId,
      receiverId: this.selectedConv.otherUserId,
      content: this.newMessage
    }).subscribe(() => {
      this.newMessage = '';
      this.openConversation(this.selectedConv!);
    });
  }

  openNewConversation() {
    this.showNewConvModal = true;
    this.followingUsers = [];

    this.followerService
      .listFollowing(this.currentUserId)
      .subscribe((ids: number[]) => {
        this.followingIds = new Set(ids);
        this.loadUsersFromIds(ids);
      });
  }

  closeModal() {
    this.showNewConvModal = false;
    this.searchUser = '';
  }

  startConversation(user: User) {
    this.convService
      .start(this.currentUserId, user.id)
      .subscribe(conv => {
        this.showNewConvModal = false;
        this.loadConversations();
        this.openConversation(conv);
      });
  }

  loadUsersFromIds(ids: number[]) {
    this.followingUsers = [];

    ids.forEach(id => {
      this.userService.getUserById(id).subscribe({
        next: user => {
          this.followingUsers = [...this.followingUsers, user];
        },
        error: err => console.error('Erreur chargement user', err)
      });
    });
  }

  logout(): void {
    localStorage.removeItem('USER');
    this.router.navigate(['/login']);
  }

}
