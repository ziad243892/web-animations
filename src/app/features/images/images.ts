import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-images',
  imports: [StudioPage],
  templateUrl: './images.html',
  styleUrl: './images.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Images {}
