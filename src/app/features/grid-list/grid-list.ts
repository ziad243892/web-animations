import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatGridListModule } from '@angular/material/grid-list';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-grid-list',
  imports: [StudioPage, MatGridListModule],
  templateUrl: './grid-list.html',
  styleUrl: './grid-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GridList {
  readonly tiles = ['Enter', 'Stay', 'Leave', 'Shared'];
}
