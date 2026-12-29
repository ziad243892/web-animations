import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-canvas',
  imports: [StudioPage],
  templateUrl: './canvas.html',
  styleUrl: './canvas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Canvas {
  private readonly surface = viewChild<ElementRef<HTMLCanvasElement>>('surface');

  constructor() {
    afterNextRender(() => {
      const node = this.surface()?.nativeElement;
      if (!node) {
        return;
      }
      const context = node.getContext('2d');
      if (!context) {
        return;
      }
      const styles = getComputedStyle(node);
      context.strokeStyle = styles.color;
      context.lineWidth = 4;
      context.lineCap = 'round';
      context.beginPath();
      context.moveTo(16, 110);
      context.bezierCurveTo(80, 110, 80, 30, 220, 30);
      context.stroke();
    });
  }
}
