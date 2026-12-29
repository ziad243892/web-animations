import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { findNavItemByUrl } from '../../core/constants/nav-items';

@Component({
  selector: 'app-studio-page',
  templateUrl: './studio-page.html',
  styleUrl: './studio-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudioPage {
  private readonly router = inject(Router);

  readonly kicker = input('');
  readonly lede = input('');

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.router.url),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  private readonly navItem = computed(() => findNavItemByUrl(this.currentUrl()));

  readonly resolvedKicker = computed(() => this.kicker() || this.navItem()?.kicker || '');
  readonly resolvedLede = computed(() => this.lede() || this.navItem()?.lede || '');
  readonly kindLabel = computed(() => {
    const kind = this.navItem()?.kind;
    if (kind === 'material') {
      return 'Angular Material';
    }
    if (kind === 'html') {
      return 'HTML & SCSS';
    }
    return '';
  });
}
