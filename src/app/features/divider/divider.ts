import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-divider',
  imports: [StudioPage, MatDividerModule],
  templateUrl: './divider.html',
  styleUrl: './divider.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Divider {}
