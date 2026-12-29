import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-tooltip',
  imports: [StudioPage, MatButtonModule, MatTooltipModule],
  templateUrl: './tooltip.html',
  styleUrl: './tooltip.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tooltip {}
