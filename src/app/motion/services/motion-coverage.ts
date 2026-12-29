import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { HIGH_TRAFFIC_FLOWS } from '../constants/high-traffic-flows';
import { CoverageReport } from '../interfaces/coverage';
import { auditCoverage, mergeCoverageReports } from '../utils/coverage';
import { MotionRuntime } from './motion-runtime';

const COVERAGE_STORAGE_KEY = 'ui-motion-kit-coverage';

@Injectable({ providedIn: 'root' })
export class MotionCoverageService {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly runtime = inject(MotionRuntime);

  readonly current = signal<CoverageReport | null>(null);
  readonly byPath = signal<Record<string, CoverageReport>>(this.readStored());
  readonly measuring = signal(false);

  readonly highTrafficReports = computed(() =>
    HIGH_TRAFFIC_FLOWS.map((flow) => this.byPath()[flow.path]).filter(
      (report): report is CoverageReport => Boolean(report),
    ),
  );

  readonly highTrafficSummary = computed(() => mergeCoverageReports(this.highTrafficReports()));

  constructor() {
    this.router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd)).subscribe(() => {
      if (!this.measuring()) {
        this.scheduleAudit();
      }
    });
  }

  start(): void {
    this.runtime.start();
    this.scheduleAudit();
  }

  auditNow(): CoverageReport {
    const reducedMotion = this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;
    const path = this.router.url.split(/[?#]/)[0] || '/overview';
    this.runtime.stamp(this.document);
    const report = auditCoverage(this.document, path, reducedMotion);
    this.current.set(report);
    this.byPath.update((current) => {
      const next = { ...current, [path]: report };
      this.persist(next);
      return next;
    });
    return report;
  }

  async measureHighTraffic(): Promise<void> {
    if (this.measuring()) {
      return;
    }

    this.measuring.set(true);
    try {
      for (const flow of HIGH_TRAFFIC_FLOWS) {
        await this.router.navigateByUrl(flow.path);
        await this.waitForPaint();
        this.auditNow();
      }
      await this.router.navigateByUrl('/coverage');
      await this.waitForPaint();
      this.auditNow();
    } finally {
      this.measuring.set(false);
    }
  }

  private scheduleAudit(): void {
    const view = this.document.defaultView;
    if (!view) {
      return;
    }
    view.requestAnimationFrame(() => {
      view.setTimeout(() => this.auditNow(), 40);
    });
  }

  private waitForPaint(): Promise<void> {
    const view = this.document.defaultView;
    if (!view) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      view.requestAnimationFrame(() => {
        view.setTimeout(resolve, 80);
      });
    });
  }

  private readStored(): Record<string, CoverageReport> {
    try {
      const raw = this.document.defaultView?.sessionStorage.getItem(COVERAGE_STORAGE_KEY);
      if (!raw) {
        return {};
      }
      const parsed = JSON.parse(raw) as Record<string, CoverageReport>;
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  private persist(reports: Record<string, CoverageReport>): void {
    try {
      this.document.defaultView?.sessionStorage.setItem(COVERAGE_STORAGE_KEY, JSON.stringify(reports));
    } catch {
      // Ignore quota / private-mode failures.
    }
  }
}
