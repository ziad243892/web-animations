import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { StudioPage } from '../../shared/studio-page/studio-page';
import { ConfirmDialog } from './confirm-dialog';

@Component({
  selector: 'app-dialogs',
  imports: [StudioPage, MatButtonModule, MatDialogModule],
  templateUrl: './dialogs.html',
  styleUrl: './dialogs.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dialogs {
  private readonly dialog = inject(MatDialog);
  readonly result = signal('');

  open(): void {
    this.dialog
      .open(ConfirmDialog, { width: '24rem' })
      .afterClosed()
      .subscribe((confirmed) => {
        this.result.set(confirmed ? 'Confirmed' : 'Closed');
      });
  }
}
