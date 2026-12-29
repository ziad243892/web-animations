import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-cards',
  imports: [StudioPage, MatCardModule, MatButtonModule],
  templateUrl: './cards.html',
  styleUrl: './cards.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cards {
  readonly samples = [
    { title: 'Enter', copy: 'Elements arrive with a short fade and rise.' },
    { title: 'Emphasis', copy: 'Hover lift keeps the card in the same slot.' },
    { title: 'Exit', copy: 'Leaving should feel quieter than arriving.' },
  ];
}
