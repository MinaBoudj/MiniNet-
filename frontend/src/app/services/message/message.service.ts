import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Message } from '../../models/message.model';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  constructor(private http: HttpClient) {}

  getMessages(senderId: number, receiverId: number): Observable<Message[]> {
    return this.http.get<Message[]>(`/api/messages/${senderId}/${receiverId}`);
  }

  sendMessage(senderId: number, receiverId: number, content: string): Observable<Message> {
    return this.http.post<Message>('/api/messages/send', {
      senderId,
      receiverId,
      content
    });
  }
}
