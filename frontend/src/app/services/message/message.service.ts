import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Message } from '../../models/message.model';

@Injectable({ providedIn: 'root' })
export class MessageService {
  constructor(private http: HttpClient) {}

  getMessages(convId: number) {
    return this.http.get<Message[]>(`/api/messages/${convId}`);
  }

  send(data: {
    conversationId: number;
    senderId: number;
    //receiverId: number;
    content: string;
  }) {
    return this.http.post('/api/messages/send', data);
  }

}

