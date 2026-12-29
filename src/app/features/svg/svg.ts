import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-svg',
  imports: [StudioPage],
  templateUrl: './svg.html',
  styleUrl: './svg.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Svg {}
