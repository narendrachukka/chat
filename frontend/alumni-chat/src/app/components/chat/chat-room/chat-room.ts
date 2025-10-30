import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subscription, finalize, catchError } from 'rxjs';
import { ChatService, Message } from '../../../services/chat';
import { SocketService } from '../../../services/socket';
import { AuthService, User } from '../../../services/auth';
import { LoadingSpinnerComponent } from '../../shared/loading-spinner.component';

@Component({
  selector: 'app-chat-room',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatListModule,
    LoadingSpinnerComponent
  ],
  templateUrl: './chat-room.html',
  styleUrl: './chat-room.scss',
  standalone: true
})
export class ChatRoom implements OnInit, OnDestroy {
  messageForm: FormGroup;
  messages: Message[] = [];
  currentUser: User | null = null;
  isLoading: boolean = true;
  isSending: boolean = false;
  private roomId: string = '';
  private subscriptions: Subscription[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private chatService: ChatService,
    private socketService: SocketService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {
    this.messageForm = this.fb.group({
      message: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.roomId = this.route.snapshot.paramMap.get('id') || '';
    this.socketService.connect();
    this.socketService.joinRoom(this.roomId);

    // Load existing messages
    this.subscriptions.push(
      this.chatService.getMessages(this.roomId).pipe(
        finalize(() => this.isLoading = false)
      ).subscribe({
        next: (messages) => {
          this.messages = messages;
        },
        error: (error) => {
          this.snackBar.open('Error loading messages', 'Close', {
            duration: 3000
          });
        }
      })
    );

    // Listen for new messages
    this.subscriptions.push(
      this.socketService.onMessage().subscribe(message => {
        this.messages = [...this.messages, message];
        setTimeout(() => this.scrollToBottom(), 100);
      })
    );

    // Get current user
    this.subscriptions.push(
      this.authService.currentUser$.subscribe(user => {
        this.currentUser = user;
      })
    );
  }

  private scrollToBottom(): void {
    const messagesContainer = document.querySelector('.messages-container');
    if (messagesContainer) {
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }

  ngOnDestroy(): void {
    this.socketService.leaveRoom(this.roomId);
    this.socketService.disconnect();
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  sendMessage(): void {
    if (this.messageForm.valid && this.currentUser && !this.isSending) {
      const { message } = this.messageForm.value;
      this.isSending = true;

      this.chatService.sendMessage(this.roomId, message)
        .pipe(finalize(() => this.isSending = false))
        .subscribe({
          next: () => {
            this.socketService.sendMessage(this.roomId, message, this.currentUser!.name);
            this.messageForm.reset();
            this.scrollToBottom();
          },
          error: () => {
            this.snackBar.open('Error sending message', 'Close', {
              duration: 3000
            });
          }
        });
    }
  }

  isOwnMessage(message: Message): boolean {
    return message.senderId === this.currentUser?.id;
  }
}
