import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-chips',
  imports: [StudioPage, MatChipsModule],
  templateUrl: './chips.html',
  styleUrl: './chips.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Chips {
  readonly filters = ['Fade', 'Slide', 'Scale', 'Spring'];
}
