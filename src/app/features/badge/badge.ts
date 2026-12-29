import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-badge',
  imports: [StudioPage, MatBadgeModule, MatButtonModule, MatIconModule],
  templateUrl: './badge.html',
  styleUrl: './badge.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Badge {}
