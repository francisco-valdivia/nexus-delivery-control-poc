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

  goToDetail(id: string): void {
    this.router.navigate(['/dts', id]);
  }
}
