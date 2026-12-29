import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-transfer-list',
  imports: [StudioPage],
  templateUrl: './transfer-list.html',
  styleUrl: './transfer-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransferList {
  readonly available = signal(['Fade', 'Slide', 'Scale']);
  readonly chosen = signal(['Spring']);

  moveRight(item: string): void {
    this.available.update((list) => list.filter((entry) => entry !== item));
    this.chosen.update((list) => [...list, item]);
  }

  moveLeft(item: string): void {
    this.chosen.update((list) => list.filter((entry) => entry !== item));
    this.available.update((list) => [...list, item]);
  }
}
