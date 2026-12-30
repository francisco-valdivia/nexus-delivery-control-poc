import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DT_DETAIL_DUMMY_DATA } from '../../core/mocks/home.mock';
import { DtDetailViewModel } from '../../core/models/home.model';

@Component({
  selector: 'app-dt-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dt-detail.component.html',
  styleUrl: './dt-detail.component.scss'
})
export class DtDetailComponent {
  readonly detail: DtDetailViewModel;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {
    const id = this.route.snapshot.paramMap.get('id') ?? 'DT34601';
    this.detail = DT_DETAIL_DUMMY_DATA[id] ?? DT_DETAIL_DUMMY_DATA['DT34601'];
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  goToQuickAction(route: string): void {
    this.router.navigate(['/dts', this.detail.id, route]);
  }

  goToIncidence(): void {
    this.router.navigate(['/dts', this.detail.id, 'incidence']);
  }
}
