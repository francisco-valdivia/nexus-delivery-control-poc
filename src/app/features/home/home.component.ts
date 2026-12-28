import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HOME_DUMMY_DATA } from '../../core/mocks/home.mock';
import { HomeViewModel } from '../../core/models/home.model';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly viewModel: HomeViewModel = HOME_DUMMY_DATA;
}
