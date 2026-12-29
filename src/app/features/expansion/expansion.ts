import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-expansion',
  imports: [StudioPage, MatExpansionModule],
  templateUrl: './expansion.html',
  styleUrl: './expansion.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Expansion {
  readonly panels = [
    { title: 'Enter', copy: 'Arrive with a short fade and a 4px rise.' },
    { title: 'Stay', copy: 'Hover should not steal layout from siblings.' },
    { title: 'Leave', copy: 'Exit quieter and faster than enter.' },
  ];
}
