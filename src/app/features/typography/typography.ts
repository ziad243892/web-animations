import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-typography',
  imports: [StudioPage],
  templateUrl: './typography.html',
  styleUrl: './typography.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Typography {}
