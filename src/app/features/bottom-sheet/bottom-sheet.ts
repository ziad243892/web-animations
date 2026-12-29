import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { StudioPage } from '../../shared/studio-page/studio-page';
import { SheetPreview } from './sheet-preview';

@Component({
  selector: 'app-bottom-sheet',
  imports: [StudioPage, MatButtonModule],
  templateUrl: './bottom-sheet.html',
  styleUrl: './bottom-sheet.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomSheet {
  private readonly bottomSheet = inject(MatBottomSheet);

  open(): void {
    this.bottomSheet.open(SheetPreview);
  }
}
