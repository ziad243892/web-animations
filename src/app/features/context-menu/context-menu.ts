import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-context-menu',
  imports: [StudioPage],
  templateUrl: './context-menu.html',
  styleUrl: './context-menu.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContextMenu {
  readonly open = signal(false);
  readonly x = signal(0);
  readonly y = signal(0);

  onContextMenu(event: MouseEvent): void {
    event.preventDefault();
    this.x.set(event.offsetX);
    this.y.set(event.offsetY);
    this.open.set(true);
  }

  close(): void {
    this.open.set(false);
  }
}
