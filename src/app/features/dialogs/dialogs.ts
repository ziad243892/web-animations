import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { StudioPage } from '../../shared/studio-page/studio-page';
import { DialogPreview } from './dialog-preview';

@Component({
  selector: 'app-dialogs',
  imports: [StudioPage, MatButtonModule],
  templateUrl: './dialogs.html',
  styleUrl: './dialogs.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dialogs {
  private readonly dialog = inject(MatDialog);

  openPreview(): void {
    this.dialog.open(DialogPreview, {
      width: 'min(420px, calc(100vw - 32px))',
      autoFocus: 'first-tabbable',
      ariaModal: true,
    });
  }
}
