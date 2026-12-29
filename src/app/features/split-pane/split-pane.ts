import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-split-pane',
  imports: [StudioPage],
  templateUrl: './split-pane.html',
  styleUrl: './split-pane.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SplitPane {}
