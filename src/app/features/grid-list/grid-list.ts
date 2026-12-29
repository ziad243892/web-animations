import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-grid-list',
  imports: [StudioPage],
  templateUrl: './grid-list.html',
  styleUrl: './grid-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GridList {}
