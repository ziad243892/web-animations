import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-carousel',
  imports: [StudioPage],
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Carousel {
  readonly slides = ['Enter', 'Emphasis', 'Exit'];
  readonly index = signal(0);
  readonly current = computed(() => this.slides[this.index()]);

  prev(): void {
    this.index.update((value) => (value === 0 ? this.slides.length - 1 : value - 1));
  }

  next(): void {
    this.index.update((value) => (value + 1) % this.slides.length);
  }
}
