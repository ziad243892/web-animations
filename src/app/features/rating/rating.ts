import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-rating',
  imports: [StudioPage],
  templateUrl: './rating.html',
  styleUrl: './rating.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Rating {}
