import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-masonry',
  imports: [StudioPage],
  templateUrl: './masonry.html',
  styleUrl: './masonry.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Masonry {}
