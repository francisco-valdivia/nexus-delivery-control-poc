import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DT_INCIDENCE_DUMMY_DATA } from '../../core/mocks/home.mock';
import { IncidenceViewModel } from '../../core/models/home.model';

@Component({
  selector: 'app-incidence-report',
  imports: [CommonModule],
  templateUrl: './incidence-report.component.html',
  styleUrl: './incidence-report.component.scss'
})
export class IncidenceReportComponent {
  readonly incidence: IncidenceViewModel;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {
    const id = this.route.snapshot.paramMap.get('id') ?? 'DT34601';
    this.incidence = DT_INCIDENCE_DUMMY_DATA[id] ?? DT_INCIDENCE_DUMMY_DATA['DT34601'];
  }

  goBack(): void {
    this.router.navigate(['/dts', this.incidence.id]);
  }
}
