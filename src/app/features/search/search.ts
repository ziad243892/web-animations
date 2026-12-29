import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-search',
  imports: [StudioPage],
  templateUrl: './search.html',
  styleUrl: './search.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Search {
  readonly query = signal('');
  readonly hint = computed(() => {
    const value = this.query().trim();
    return value ? `Looking for “${value}”` : 'Type to preview a match.';
  });

  onQuery(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.query.set(target?.value ?? '');
  }

  clear(): void {
    this.query.set('');
  }
}
