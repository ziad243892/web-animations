import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-color-picker',
  imports: [StudioPage],
  templateUrl: './color-picker.html',
  styleUrl: './color-picker.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColorPicker {
  readonly color = signal('#4c6fff');

  onColor(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    if (target?.value) {
      this.color.set(target.value);
    }
  }
}
