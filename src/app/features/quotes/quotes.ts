import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-quotes',
  imports: [StudioPage],
  templateUrl: './quotes.html',
  styleUrl: './quotes.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Quotes {}
