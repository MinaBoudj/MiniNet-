import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  sender: 'me' | 'friend';
  text: string;
  time: string;
}

interface Conversation {
  id: number;
  name: string;
  avatarUrl: string;
  lastMessage: string;
  lastTime: string;
  unread?: boolean;
  messages: ChatMessage[];
}

@Component({
  selector: 'app-friends-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './friends-list.component.html',
  styleUrls: ['./friends-list.component.css']
})
export class FriendsListComponent {

  conversations: Conversation[] = [
    {
      id: 1,
      name: 'Nadia',
      avatarUrl: 'https://i.pravatar.cc/150?img=45',
      lastMessage: 'Franchement ça ressemble à Insta 😂',
      lastTime: '10:14',
      unread: true,
      messages: [
        { sender: 'friend', text: 'Hey, tu as vu le nouveau MiniNet ? 😄', time: '10:12' },
        { sender: 'me',     text: 'Oui, je suis en train de tester le feed !', time: '10:13' },
        { sender: 'friend', text: 'Franchement ça ressemble à Insta 😂', time: '10:14' },
        { sender: 'me',     text: 'Grave ! On pourra bientôt chatter ici aussi.', time: '10:15' }
      ]
    },
    {
      id: 2,
      name: 'Sabrina',
      avatarUrl: 'https://i.pravatar.cc/150?img=32',
      lastMessage: 'On se voit ce week-end ?',
      lastTime: 'Hier',
      messages: [
        { sender: 'friend', text: 'Tu fais quoi samedi ?', time: '18:20' },
        { sender: 'me',     text: 'Je suis libre l’après-midi 😊', time: '18:22' }
      ]
    },
    {
      id: 3,
      name: 'Anas',
      avatarUrl: 'https://i.pravatar.cc/150?img=12',
      lastMessage: 'Merci pour le projet 🙏',
      lastTime: 'Lun',
      messages: [
        { sender: 'friend', text: 'Merci pour ton aide sur MiniNet 🙏', time: '09:01' },
        { sender: 'me',     text: 'Avec plaisir !', time: '09:05' }
      ]
    }
  ];

  selectedConversation: Conversation | null = this.conversations[0];

  // texte en cours d’écriture
  newMessageText = '';

  selectConversation(conv: Conversation) {
    this.selectedConversation = conv;
    conv.unread = false;
  }

  sendMessage() {
    if (!this.selectedConversation) return;

    const text = this.newMessageText.trim();
    if (!text) return;

    const now = new Date();
    const time = now.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });

    this.selectedConversation.messages.push({
      sender: 'me',
      text,
      time
    });

    // mettre à jour le "dernier message"
    this.selectedConversation.lastMessage = text;
    this.selectedConversation.lastTime = time;

    this.newMessageText = '';
  }
}
