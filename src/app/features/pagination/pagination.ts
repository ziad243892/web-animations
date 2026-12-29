import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageEvent, MatPaginatorModule } from '@angular/material/paginator';
import { signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-pagination',
  imports: [StudioPage, MatPaginatorModule],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pagination {
  readonly length = 120;
  readonly pageSize = 10;
  readonly pageIndex = signal(0);

  onPage(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
  }
}
