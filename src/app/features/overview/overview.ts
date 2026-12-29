import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { ALL_NAV_ITEMS } from '../../core/constants/nav-items';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-overview',
  imports: [StudioPage, MatIconModule, RouterLink],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Overview {
  readonly destinations = ALL_NAV_ITEMS.filter((item) => item.path !== '/overview');
}
