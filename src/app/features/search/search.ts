import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { StudioPage } from '../../shared/studio-page/studio-page';

const SEARCH_ITEMS = [
  { label: 'Buttons', path: '/buttons' },
  { label: 'Forms', path: '/forms' },
  { label: 'File upload', path: '/file-upload' },
  { label: 'Dropzone', path: '/dropzone' },
  { label: 'Coverage', path: '/coverage' },
];

@Component({
  selector: 'app-search',
  imports: [StudioPage, FormsModule, MatFormFieldModule, MatInputModule, MatIconModule, RouterLink],
  templateUrl: './search.html',
  styleUrl: './search.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Search {
  readonly query = signal('');
  readonly results = computed(() => {
    const value = this.query().trim().toLowerCase();
    if (!value) {
      return SEARCH_ITEMS;
    }
    return SEARCH_ITEMS.filter((item) => item.label.toLowerCase().includes(value));
  });
}
