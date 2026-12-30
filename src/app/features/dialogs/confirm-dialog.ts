import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm-dialog',
  imports: [MatButtonModule, MatDialogModule],
  template: `
    <h2 mat-dialog-title>Send this request?</h2>
    <mat-dialog-content>The actions answer on press, then the overlay closes.</mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button type="button" class="ds-button ds-button--primary" mat-dialog-close>Cancel</button>
      <button mat-flat-button type="button" class="ds-button ds-button--primary" [mat-dialog-close]="true">
        Confirm
      </button>
    </mat-dialog-actions>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialog {}
