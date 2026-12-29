import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-preview',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './dialog-preview.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogPreview {}
