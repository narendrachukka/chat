import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RoomService } from '../../../services/room';

@Component({
  selector: 'app-create-room',
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './create-room.html',
  styleUrl: './create-room.scss',
  standalone: true
})
export class CreateRoom {
  constructor(
    private roomService: RoomService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  createRoom(): void {
    this.roomService.createRoom().subscribe({
      next: (room) => {
        this.snackBar.open(`Room created! Code: ${room.code}`, 'Close', {
          duration: 5000
        });
        this.router.navigate(['/chat', room.roomId]);
      },
      error: (error) => {
        this.snackBar.open('Error creating room', 'Close', {
          duration: 3000
        });
      }
    });
  }
}
