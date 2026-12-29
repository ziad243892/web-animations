import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-links',
  imports: [StudioPage, RouterLink],
  templateUrl: './links.html',
  styleUrl: './links.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Links {}
