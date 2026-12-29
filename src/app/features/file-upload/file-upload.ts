import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-file-upload',
  imports: [StudioPage],
  templateUrl: './file-upload.html',
  styleUrl: './file-upload.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FileUpload {
  readonly fileName = signal('');
  readonly received = signal(false);

  onFile(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    const file = input?.files?.item(0);
    this.fileName.set(file?.name ?? '');
    this.received.set(Boolean(file));
  }
}
