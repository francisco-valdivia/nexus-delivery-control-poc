import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PLACEHOLDER_MODULES } from '../../core/mocks/home.mock';

@Component({
  selector: 'app-maneuvers',
  imports: [CommonModule],
  templateUrl: './maneuvers.component.html',
  styleUrl: './maneuvers.component.scss'
})
export class ManeuversComponent {
  readonly module = PLACEHOLDER_MODULES['maneuvers'];

  constructor(private readonly router: Router) {}

  goHome(): void {
    this.router.navigate(['/']);
  }
}
