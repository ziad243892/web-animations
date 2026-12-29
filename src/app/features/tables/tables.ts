import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { StudioPage } from '../../shared/studio-page/studio-page';

interface MotionRow {
  element: string;
  duration: string;
  easing: string;
}

@Component({
  selector: 'app-tables',
  imports: [StudioPage, MatTableModule],
  templateUrl: './tables.html',
  styleUrl: './tables.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tables {
  readonly displayedColumns = ['element', 'duration', 'easing'];
  readonly rows: MotionRow[] = [
    { element: 'Button press', duration: '120ms', easing: 'standard' },
    { element: 'Link underline', duration: '160ms', easing: 'emphasized' },
    { element: 'Card hover', duration: '180ms', easing: 'decelerate' },
    { element: 'Dialog enter', duration: '240ms', easing: 'emphasized' },
  ];
}
