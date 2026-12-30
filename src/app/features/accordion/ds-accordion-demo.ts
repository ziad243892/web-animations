import { ChangeDetectionStrategy, Component, input, linkedSignal } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import {
  ACCORDION_BODY_AR,
  ACCORDION_BODY_EN,
  ACCORDION_TITLE_AR,
  ACCORDION_TITLE_EN,
  DsAccordionDemoSpec,
  demoHostClass,
} from './accordion-demo.model';

@Component({
  selector: 'app-ds-accordion-demo',
  imports: [MatExpansionModule, MatIconModule],
  host: {
    class: 'ds-accordion-demo',
  },
  styles: `
    :host {
      display: block;
      min-width: 0;
      max-width: 350px;
      width: 100%;
    }
  `,
  template: `
    @let specValue = spec();
    <mat-accordion class="ds-accordion-group" displayMode="flat">
      <mat-expansion-panel
        [class]="hostClass()"
        [expanded]="expanded()"
        (expandedChange)="expanded.set($event)"
        [disabled]="specValue.disabled"
        [hideToggle]="true"
      >
        <mat-expansion-panel-header>
          <mat-panel-title class="ds-accordion__header">
            @if (iconBeforeTitle()) {
              <mat-icon class="ds-accordion__icon" aria-hidden="true">{{ iconName() }}</mat-icon>
            }
            <span
              class="ds-accordion__title"
              [attr.lang]="specValue.rtl ? 'ar' : null"
              [attr.dir]="specValue.rtl ? 'rtl' : 'ltr'"
            >
              {{ specValue.rtl ? titleAr : titleEn }}
            </span>
            @if (!iconBeforeTitle()) {
              <mat-icon class="ds-accordion__icon ds-accordion__icon--end" aria-hidden="true">{{ iconName() }}</mat-icon>
            }
          </mat-panel-title>
        </mat-expansion-panel-header>
        <p
          class="ds-accordion__body"
          [attr.lang]="specValue.rtl ? 'ar' : null"
          [attr.dir]="specValue.rtl ? 'rtl' : 'ltr'"
        >
          {{ specValue.rtl ? bodyAr : bodyEn }}
        </p>
      </mat-expansion-panel>
    </mat-accordion>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DsAccordionDemo {
  readonly spec = input.required<DsAccordionDemoSpec>();

  readonly expanded = linkedSignal(() => this.spec().expanded);

  readonly titleEn = ACCORDION_TITLE_EN;
  readonly titleAr = ACCORDION_TITLE_AR;
  readonly bodyEn = ACCORDION_BODY_EN;
  readonly bodyAr = ACCORDION_BODY_AR;

  hostClass(): string {
    return demoHostClass(this.spec());
  }

  /** Figma DOM order: RTL trailing & LTR leading put the icon before the title. */
  iconBeforeTitle(): boolean {
    const specValue = this.spec();
    return specValue.rtl === (specValue.iconAlignment === 'trailing');
  }

  iconName(): string {
    return this.expanded() ? 'keyboard_arrow_up' : 'keyboard_arrow_down';
  }
}