import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-bottom-nav',
  imports: [StudioPage, RouterLink],
  templateUrl: './bottom-nav.html',
  styleUrl: './bottom-nav.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomNav {}
