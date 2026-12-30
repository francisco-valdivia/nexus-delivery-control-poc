import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DT_TIMELINE_DUMMY_DATA } from '../../core/mocks/home.mock';
import { DtTimelineViewModel } from '../../core/models/home.model';

@Component({
  selector: 'app-timeline',
  imports: [CommonModule],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss'
})
export class TimelineComponent {
  readonly timeline: DtTimelineViewModel;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {
    const id = this.route.snapshot.paramMap.get('id') ?? 'DT34601';
    this.timeline = DT_TIMELINE_DUMMY_DATA[id] ?? DT_TIMELINE_DUMMY_DATA['DT34601'];
  }

  goBack(): void {
    this.router.navigate(['/dts', this.timeline.id]);
  }

  goToIncidence(): void {
    this.router.navigate(['/dts', this.timeline.id, 'incidence']);
  }
}
