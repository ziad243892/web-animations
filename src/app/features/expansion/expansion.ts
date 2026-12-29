import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-expansion',
  imports: [StudioPage],
  templateUrl: './expansion.html',
  styleUrl: './expansion.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Expansion {}
