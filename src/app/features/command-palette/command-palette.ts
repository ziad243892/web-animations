import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ALL_NAV_ITEMS } from '../../core/constants/nav-items';
import { StudioPage } from '../../shared/studio-page/studio-page';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-command-palette',
  imports: [StudioPage, RouterLink],
  templateUrl: './command-palette.html',
  styleUrl: './command-palette.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommandPalette {
  readonly query = signal('');
  readonly matches = computed(() => {
    const needle = this.query().toLowerCase();
    return ALL_NAV_ITEMS.filter((item) => item.path !== '/command-palette' && item.label.toLowerCase().includes(needle)).slice(0, 6);
  });

  onQuery(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.query.set(target?.value ?? '');
  }
}
