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
  readonly fileName = signal('');

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.fileName.set(event.dataTransfer?.files[0]?.name ?? '');
  }

  onFile(event: Event): void {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) {
      return;
    }
    this.fileName.set(input.files?.[0]?.name ?? '');
  }
}
