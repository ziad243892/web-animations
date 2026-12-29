import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatListModule } from '@angular/material/list';
import { inject } from '@angular/core';

@Component({
  selector: 'app-sheet-preview',
  imports: [MatListModule],
  templateUrl: './sheet-preview.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SheetPreview {
  private readonly sheetRef = inject(MatBottomSheetRef<SheetPreview>);

  close(action: string): void {
    this.sheetRef.dismiss(action);
  }
}
