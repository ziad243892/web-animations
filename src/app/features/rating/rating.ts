import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-rating',
  imports: [StudioPage],
  templateUrl: './rating.html',
  styleUrl: './rating.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Rating {
  readonly value = signal(3);
  readonly stars = [1, 2, 3, 4, 5];

  setValue(star: number): void {
    this.value.set(star);
  }
}
