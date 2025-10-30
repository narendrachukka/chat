import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SocketService {
  private socket: Socket;

  constructor() {
    this.socket = io('http://localhost:5000', {
      autoConnect: false
    });
  }

  connect(): void {
    this.socket.connect();
  }

  disconnect(): void {
    this.socket.disconnect();
  }

  joinRoom(roomCode: string): void {
    this.socket.emit('joinRoom', roomCode);
  }

  leaveRoom(roomCode: string): void {
    this.socket.emit('leaveRoom', roomCode);
  }

  sendMessage(roomCode: string, message: string, sender: string): void {
    this.socket.emit('chatMessage', { roomCode, message, sender });
  }

  onMessage(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('message', (data) => {
        observer.next(data);
      });
      return () => this.socket.off('message');
    });
  }
}
