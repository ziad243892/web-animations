import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { ZOOM_DEFAULT_INDEX, ZOOM_LEVELS, ZOOM_STORAGE_KEY } from '../constants/zoom';

@Injectable({ providedIn: 'root' })
export class ZoomService {
  private readonly document = inject(DOCUMENT);
  private readonly index = signal(this.readInitialIndex());

  readonly scale = computed(() => ZOOM_LEVELS[this.index()] ?? 1);
  readonly percent = computed(() => Math.round(this.scale() * 100));
  readonly atMin = computed(() => this.index() <= 0);
  readonly atMax = computed(() => this.index() >= ZOOM_LEVELS.length - 1);
  readonly atDefault = computed(() => this.index() === ZOOM_DEFAULT_INDEX);

  constructor() {
    effect(() => {
      const scale = this.scale();
      this.document.documentElement.style.setProperty('--app-zoom', String(scale));
      this.persist(this.index());
    });
  }

  zoomIn(): void {
    if (this.atMax()) {
      return;
    }
    this.index.update((value) => value + 1);
  }

  zoomOut(): void {
    if (this.atMin()) {
      return;
    }
    this.index.update((value) => value - 1);
  }

  reset(): void {
    this.index.set(ZOOM_DEFAULT_INDEX);
  }

  private readInitialIndex(): number {
    try {
      const raw = this.document.defaultView?.localStorage.getItem(ZOOM_STORAGE_KEY);
      const parsed = raw == null ? NaN : Number.parseInt(raw, 10);
      if (Number.isInteger(parsed) && parsed >= 0 && parsed < ZOOM_LEVELS.length) {
        return parsed;
      }
    } catch {
      // Ignore storage failures.
    }
    return ZOOM_DEFAULT_INDEX;
  }

  private persist(index: number): void {
    try {
      this.document.defaultView?.localStorage.setItem(ZOOM_STORAGE_KEY, String(index));
    } catch {
      // Ignore quota / private-mode failures.
    }
  }
}
