import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-inputs',
  imports: [StudioPage],
  templateUrl: './inputs.html',
  styleUrl: './inputs.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Inputs {}
