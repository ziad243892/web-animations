import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService } from '../../core/services/theme';
import { StudioPage } from '../../shared/studio-page/studio-page';
import {
  BUTTON_SURFACE_THEME_STORAGE_KEY,
  ButtonSurfaceTheme,
} from './button-surface-theme';
import { BUTTON_BOARD_SECTIONS, demoSpecKey } from './button-demo.model';
import { DsButtonDemo } from './ds-button-demo';

@Component({
  selector: 'app-buttons',
  imports: [StudioPage, DsButtonDemo, MatButtonModule, MatIconModule],
  templateUrl: './buttons.html',
  styleUrl: './buttons.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Buttons {
  private readonly document = inject(DOCUMENT);
  private readonly theme = inject(ThemeService);

  readonly sections = BUTTON_BOARD_SECTIONS;
  readonly specKey = demoSpecKey;
  readonly surfaceTheme = signal<ButtonSurfaceTheme>(this.readInitialSurfaceTheme());

  constructor() {
    effect(() => {
      this.persistSurfaceTheme(this.surfaceTheme());
    });
  }

  readonly surfaceDark = computed(() => this.surfaceTheme() === 'dark');

  toggleSurfaceTheme(): void {
    this.surfaceTheme.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  private readInitialSurfaceTheme(): ButtonSurfaceTheme {
    const stored = this.readStoredSurfaceTheme();
    if (stored) {
      return stored;
    }

    return this.theme.isDark() ? 'dark' : 'light';
  }

  private readStoredSurfaceTheme(): ButtonSurfaceTheme | null {
    try {
      const value = this.document.defaultView?.localStorage.getItem(BUTTON_SURFACE_THEME_STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  private persistSurfaceTheme(theme: ButtonSurfaceTheme): void {
    try {
      this.document.defaultView?.localStorage.setItem(BUTTON_SURFACE_THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore quota / private-mode failures.
    }
  }
}