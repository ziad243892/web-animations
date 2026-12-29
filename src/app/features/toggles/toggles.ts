import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-toggles',
  imports: [StudioPage],
  templateUrl: './toggles.html',
  styleUrl: './toggles.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Toggles {}
