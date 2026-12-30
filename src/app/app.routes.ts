import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { DtDetailComponent } from './features/dt-detail/dt-detail.component';
import { TimelineComponent } from './features/timeline/timeline.component';
import { IncidenceReportComponent } from './features/incidence-report/incidence-report.component';
import { CommentsComponent } from './features/comments/comments.component';
import { ShortagesComponent } from './features/shortages/shortages.component';
import { RejectionsComponent } from './features/rejections/rejections.component';
import { ReportsComponent } from './features/reports/reports.component';
import { ManeuversComponent } from './features/maneuvers/maneuvers.component';
import { DocsComponent } from './features/docs/docs.component';
import { ChatComponent } from './features/chat/chat.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'dts/:id', component: DtDetailComponent },
  { path: 'dts/:id/timeline', component: TimelineComponent },
  { path: 'dts/:id/incidence', component: IncidenceReportComponent },
  { path: 'dts/:id/comments', component: CommentsComponent },
  { path: 'dts/:id/shortages', component: ShortagesComponent },
  { path: 'dts/:id/rejections', component: RejectionsComponent },
  { path: 'reports', component: ReportsComponent },
  { path: 'maneuvers', component: ManeuversComponent },
  { path: 'docs', component: DocsComponent },
  { path: 'chat', component: ChatComponent },
  { path: '**', redirectTo: '' }
];
