import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SocketService } from './socket';

export interface Message {
  _id: string;
  roomId: string;
  senderId: string;
  text: string;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private apiUrl = 'http://localhost:5000/api/messages';

  constructor(
    private http: HttpClient,
    private socketService: SocketService
  ) { }

  getMessages(roomId: string): Observable<Message[]> {
    return this.http.get<Message[]>(`${this.apiUrl}/${roomId}`);
  }

  sendMessage(roomId: string, text: string): Observable<Message> {
    return this.http.post<Message>(`${this.apiUrl}/${roomId}`, { text });
  }

  onNewMessage(): Observable<any> {
    return this.socketService.onMessage();
  }
}
