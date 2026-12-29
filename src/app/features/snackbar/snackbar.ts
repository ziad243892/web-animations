import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-snackbar',
  imports: [StudioPage, MatButtonModule],
  templateUrl: './snackbar.html',
  styleUrl: './snackbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Snackbar {
  private readonly snackBar = inject(MatSnackBar);

  open(): void {
    this.snackBar.open('Motion saved', 'Undo', { duration: 3200 });
  }
}
