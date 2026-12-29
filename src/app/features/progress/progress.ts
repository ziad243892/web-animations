import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-progress',
  imports: [StudioPage, MatProgressBarModule, MatProgressSpinnerModule],
  templateUrl: './progress.html',
  styleUrl: './progress.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Progress {
  readonly value = signal(62);
}
