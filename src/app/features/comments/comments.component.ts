import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DT_COMMENTS_DUMMY_DATA, DT_DETAIL_DUMMY_DATA } from '../../core/mocks/home.mock';
import { CommentItem } from '../../core/models/home.model';

@Component({
  selector: 'app-comments',
  imports: [CommonModule],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.scss'
})
export class CommentsComponent {
  readonly id: string;
  readonly title: string;
  readonly comments: CommentItem[];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {
    this.id = this.route.snapshot.paramMap.get('id') ?? 'DT34601';
    const detail = DT_DETAIL_DUMMY_DATA[this.id] ?? DT_DETAIL_DUMMY_DATA['DT34601'];
    this.title = `${detail.code} · ${detail.client}`;
    this.comments = DT_COMMENTS_DUMMY_DATA[this.id] ?? [];
  }

  goBack(): void {
    this.router.navigate(['/dts', this.id]);
  }
}
