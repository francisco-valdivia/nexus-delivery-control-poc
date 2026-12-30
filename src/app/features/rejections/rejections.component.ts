import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DT_DETAIL_DUMMY_DATA, DT_REJECTIONS_DUMMY_DATA } from '../../core/mocks/home.mock';
import { RejectionItem } from '../../core/models/home.model';

@Component({
  selector: 'app-rejections',
  standalone: true,
  templateUrl: './rejections.component.html',
  styleUrl: './rejections.component.scss',
  imports: [CommonModule]
})
export class RejectionsComponent {
  readonly id: string;
  readonly title: string;
  readonly rejections: RejectionItem[];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {
    this.id = this.route.snapshot.paramMap.get('id') ?? 'DT34601';
    const detail = DT_DETAIL_DUMMY_DATA[this.id] ?? DT_DETAIL_DUMMY_DATA['DT34601'];
    this.title = `${detail.code} · ${detail.client}`;
    this.rejections = DT_REJECTIONS_DUMMY_DATA[this.id] ?? [];
  }

  goBack(): void {
    this.router.navigate(['/dts', this.id]);
  }
}
