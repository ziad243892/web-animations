import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-pagination',
  imports: [StudioPage],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pagination {}
