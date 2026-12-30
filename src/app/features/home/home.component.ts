import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HOME_DUMMY_DATA } from '../../core/mocks/home.mock';
import { HomeViewModel } from '../../core/models/home.model';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  constructor(private readonly router: Router) {}

  readonly viewModel: HomeViewModel = HOME_DUMMY_DATA;

  private readonly navRouteMap: Record<string, string> = {
    reportes: '/reports',
    maniobras: '/maneuvers',
    docs: '/docs',
    chat: '/chat'
  };

  goToDetail(id: string): void {
    this.router.navigate(['/dts', id]);
  }

  goToModule(label: string): void {
    const route = this.navRouteMap[label.toLowerCase()];
    if (!route) {
      return;
    }

    this.router.navigate([route]);
  }
}
