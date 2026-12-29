import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-figure',
  imports: [StudioPage],
  templateUrl: './figure.html',
  styleUrl: './figure.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Figure {}
