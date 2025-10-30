import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RoomService } from '../../../services/room';

@Component({
  selector: 'app-join-room',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './join-room.html',
  styleUrl: './join-room.scss',
  standalone: true
})
export class JoinRoom {
  joinForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private roomService: RoomService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.joinForm = this.fb.group({
      code: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.joinForm.valid) {
      const { code } = this.joinForm.value;
      this.roomService.joinRoom(code).subscribe({
        next: (room) => {
          this.router.navigate(['/chat', room.roomId]);
        },
        error: (error) => {
          this.snackBar.open(error.error.message || 'Error joining room', 'Close', {
            duration: 3000
          });
        }
      });
    }
  }
}
