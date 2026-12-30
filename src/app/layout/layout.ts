import { BreakpointObserver } from '@angular/cdk/layout';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { NAV_GROUPS, findNavItemByUrl } from '../core/constants/nav-items';
import { ThemeService } from '../core/services/theme';
import { ZoomService } from '../core/services/zoom';
import { MotionCoverageService } from '../motion/services/motion-coverage';

@Component({
  selector: 'app-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatTooltipModule,
    MatDividerModule,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Layout {
  private readonly router = inject(Router);
  private readonly breakpointObserver = inject(BreakpointObserver);
  readonly theme = inject(ThemeService);
  readonly zoom = inject(ZoomService);
  readonly coverage = inject(MotionCoverageService);

  constructor() {
    this.coverage.start();
  }

  readonly navGroups = NAV_GROUPS;
  readonly hiddenGroups = new Set(
    NAV_GROUPS.filter((group) =>
      group.items.every((item) => item.className?.split(' ').includes('d-none')),
    ).map((group) => group.label),
  );

  readonly isMobile = toSignal(
    this.breakpointObserver.observe('(max-width: 959px)').pipe(map((state) => state.matches)),
    { initialValue: this.breakpointObserver.isMatched('(max-width: 959px)') },
  );

  readonly sidenavOpened = linkedSignal(() => !this.isMobile());
  readonly sidenavMode = computed(() => (this.isMobile() ? 'over' : 'side'));

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.router.url),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  readonly currentItem = computed(() => findNavItemByUrl(this.currentUrl()));
  readonly pageTitle = computed(() => this.currentItem()?.label ?? 'Motion Kit');

  toggleSidenav(): void {
    this.sidenavOpened.update((opened) => !opened);
  }

  onSidenavOpenedChange(opened: boolean): void {
    this.sidenavOpened.set(opened);
  }

  onNavigate(): void {
    if (this.isMobile()) {
      this.sidenavOpened.set(false);
    }
  }
}
