import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-split-pane',
  imports: [StudioPage],
  templateUrl: './split-pane.html',
  styleUrl: './split-pane.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SplitPane {
  readonly start = signal(42);

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.start.set(Number(target?.value ?? 42));
  }
}
