import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-speed-dial',
  imports: [StudioPage],
  templateUrl: './speed-dial.html',
  styleUrl: './speed-dial.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeedDial {
  readonly open = signal(false);

  toggle(): void {
    this.open.update((value) => !value);
  }
}
