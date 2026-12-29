import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-audio',
  imports: [StudioPage],
  templateUrl: './audio.html',
  styleUrl: './audio.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Audio {}
