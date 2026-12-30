import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PLACEHOLDER_MODULES } from '../../core/mocks/home.mock';

@Component({
  selector: 'app-chat',
  imports: [CommonModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent {
  readonly module = PLACEHOLDER_MODULES['chat'];

  constructor(private readonly router: Router) {}

  goHome(): void {
    this.router.navigate(['/']);
  }
}
