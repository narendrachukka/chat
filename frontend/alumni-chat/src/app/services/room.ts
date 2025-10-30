import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Room {
  roomId: string;
  code: string;
}

@Injectable({
  providedIn: 'root',
})
export class RoomService {
  private apiUrl = 'http://localhost:5000/api/rooms';

  constructor(private http: HttpClient) { }

  createRoom(): Observable<Room> {
    return this.http.post<Room>(this.apiUrl, {});
  }

  joinRoom(code: string): Observable<Room> {
    return this.http.post<Room>(`${this.apiUrl}/join`, { code });
  }
}
