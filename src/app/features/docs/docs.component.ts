import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PLACEHOLDER_MODULES } from '../../core/mocks/home.mock';

@Component({
  selector: 'app-docs',
  imports: [CommonModule],
  templateUrl: './docs.component.html',
  styleUrl: './docs.component.scss'
})
export class DocsComponent {
  readonly module = PLACEHOLDER_MODULES['docs'];

  constructor(private readonly router: Router) {}

  goHome(): void {
    this.router.navigate(['/']);
  }
}
