import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService } from '../../core/services/theme';
import { StudioPage } from '../../shared/studio-page/studio-page';
import {
  ACCORDION_BOARD_SECTIONS,
  ACCORDION_MATRIX_COLS,
  demoSpecKey,
} from './accordion-demo.model';
import {
  ACCORDION_SURFACE_THEME_STORAGE_KEY,
  AccordionSurfaceTheme,
} from './accordion-surface-theme';
import { DsAccordionDemo } from './ds-accordion-demo';
import { DsAccordionStack } from './ds-accordion-stack';

@Component({
  selector: 'app-accordion',
  imports: [StudioPage, DsAccordionDemo, DsAccordionStack, MatButtonModule, MatIconModule],
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Accordion {
  private readonly document = inject(DOCUMENT);
  private readonly theme = inject(ThemeService);

  readonly sections = ACCORDION_BOARD_SECTIONS;
  readonly matrixCols = ACCORDION_MATRIX_COLS;
  readonly specKey = demoSpecKey;
  readonly surfaceTheme = signal<AccordionSurfaceTheme>(this.readInitialSurfaceTheme());

  constructor() {
    effect(() => {
      this.persistSurfaceTheme(this.surfaceTheme());
    });
  }

  readonly surfaceDark = computed(() => this.surfaceTheme() === 'dark');

  toggleSurfaceTheme(): void {
    this.surfaceTheme.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  private readInitialSurfaceTheme(): AccordionSurfaceTheme {
    const stored = this.readStoredSurfaceTheme();
    if (stored) {
      return stored;
    }

    return this.theme.isDark() ? 'dark' : 'light';
  }

  private readStoredSurfaceTheme(): AccordionSurfaceTheme | null {
    try {
      const value = this.document.defaultView?.localStorage.getItem(ACCORDION_SURFACE_THEME_STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  private persistSurfaceTheme(theme: AccordionSurfaceTheme): void {
    try {
      this.document.defaultView?.localStorage.setItem(ACCORDION_SURFACE_THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore quota / private-mode failures.
    }
  }
}