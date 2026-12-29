import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-timepicker',
  imports: [StudioPage],
  templateUrl: './timepicker.html',
  styleUrl: './timepicker.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Timepicker {}
