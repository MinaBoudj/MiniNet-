import { Component, OnInit } from '@angular/core';
import { MessageService } from '../../services/message/message.service';
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-followers',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './followers.component.html',
  styleUrls: ['./followers.component.css']
})
export class FollowersComponent implements OnInit {

  conversations: any[] = [];
  selectedConversation: any = null;
  newMessageText = '';

  userId!: number;

  constructor(private messageService: MessageService) {}

  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('USER')!);
    this.userId = user.id;

    this.loadFakeConversations();
  }

  loadFakeConversations() {
    this.conversations = [
      { id: 2, name: "Ami 2", avatarUrl: "https://i.pravatar.cc/150?u=2", lastMessage: "Salut !", lastTime: "12:45", unread: true, messages: [] },
      { id: 3, name: "Ami 3", avatarUrl: "https://i.pravatar.cc/150?u=3", lastMessage: "Ça va ?", lastTime: "Hier", unread: false, messages: [] }
    ];
  }

  selectConversation(conv: any) {
    this.selectedConversation = conv;

    this.messageService.getMessages(this.userId, conv.id)
      .subscribe(msgs => {
        conv.messages = msgs.map(m => ({
          text: m.content,
          sender: m.senderId === this.userId ? "me" : "friend",
          time: new Date(m.createdAt).toLocaleTimeString()
        }));
      });
  }

  sendMessage() {
    if (!this.newMessageText.trim()) return;

    this.messageService.sendMessage(this.userId, this.selectedConversation.id, this.newMessageText)
      .subscribe(msg => {
        this.selectedConversation.messages.push({
          text: msg.content,
          sender: 'me',
          time: new Date(msg.createdAt).toLocaleTimeString()
        });
        this.newMessageText = '';
      });
  }
}
