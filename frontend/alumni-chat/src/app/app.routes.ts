import { Routes } from '@angular/router';
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';
import { CreateRoom } from './components/room/create-room/create-room';
import { JoinRoom } from './components/room/join-room/join-room';
import { ChatRoom } from './components/chat/chat-room/chat-room';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { 
    path: 'rooms',
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'create', pathMatch: 'full' },
      { path: 'create', component: CreateRoom },
      { path: 'join', component: JoinRoom }
    ]
  },
  { 
    path: 'chat/:id',
    component: ChatRoom,
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/login' }
];
