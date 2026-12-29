import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-dropzone',
  imports: [StudioPage],
  templateUrl: './dropzone.html',
  styleUrl: './dropzone.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dropzone {
  readonly active = signal(false);
  readonly received = signal(false);
  readonly name = signal('Drop a file here');

  onDrag(active: boolean, event: DragEvent): void {
    event.preventDefault();
    this.active.set(active);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.active.set(false);
    const file = event.dataTransfer?.files.item(0);
    this.received.set(Boolean(file));
    this.name.set(file?.name ?? 'Drop a file here');
  }
}
