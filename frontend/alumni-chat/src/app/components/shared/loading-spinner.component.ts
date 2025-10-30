import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loading-spinner',
  template: `
    <div class="spinner-container" [style.height]="height">
      <mat-spinner [diameter]="40"></mat-spinner>
      <p *ngIf="message">{{ message }}</p>
    </div>
  `,
  styles: [`
    .spinner-container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      min-height: 100px;
    }
    p {
      margin-top: 1rem;
      color: #666;
    }
  `],
  imports: [CommonModule, MatProgressSpinnerModule],
  standalone: true
})
export class LoadingSpinnerComponent {
  @Input() message?: string;
  @Input() height: string = '200px';
}