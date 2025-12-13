import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import {Conversation} from "../../models/conversation.model";

@Injectable({ providedIn: 'root' })
export class ConversationService {
  constructor(private http: HttpClient) {}

  getConversations(userId: number) {
    return this.http.get<Conversation[]>(`/api/conversations/${userId}`);
  }

  start(u1: number, u2: number) {
    return this.http.post<any>(`/api/conversations/start/${u1}/${u2}`, {});
  }
}
