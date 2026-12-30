import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { ACCORDION_BODY_EN, ACCORDION_TITLE_EN } from './accordion-demo.model';

const STACK_ITEMS = [
  {
    id: 'one',
    title: ACCORDION_TITLE_EN,
    body: 'Open panels independently — same Alkhwarizmi header, borders, and keyboard arrow icons as the spec matrix.',
  },
  {
    id: 'two',
    title: 'Second panel',
    body: ACCORDION_BODY_EN,
  },
  {
    id: 'three',
    title: 'Third panel',
    body: 'Body copy uses Text md/Plain (#384250) with 6px padding inside the bordered container.',
  },
] as const;

@Component({
  selector: 'app-ds-accordion-stack',
  imports: [MatExpansionModule, MatIconModule],
  host: {
    class: 'ds-accordion-stack',
  },
  template: `
    <mat-accordion class="ds-accordion-group ds-accordion-group--stack" displayMode="flat" multi>
      @for (item of items; track item.id; let index = $index) {
        <mat-expansion-panel
          class="ds-accordion ds-accordion--icon-trailing"
          [expanded]="openIds().has(item.id)"
          (expandedChange)="setOpen(item.id, $event)"
          [hideToggle]="true"
        >
          <mat-expansion-panel-header>
            <mat-panel-title class="ds-accordion__header">
              <span class="ds-accordion__title">{{ item.title }}</span>
              <mat-icon class="ds-accordion__icon ds-accordion__icon--end" aria-hidden="true">
                {{ openIds().has(item.id) ? 'keyboard_arrow_up' : 'keyboard_arrow_down' }}
              </mat-icon>
            </mat-panel-title>
          </mat-expansion-panel-header>
          <p class="ds-accordion__body">{{ item.body }}</p>
        </mat-expansion-panel>
      }
    </mat-accordion>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
      max-width: 350px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DsAccordionStack {
  readonly items = STACK_ITEMS;
  readonly openIds = signal(new Set<string>(['one']));

  setOpen(id: string, open: boolean): void {
    this.openIds.update((current) => {
      const next = new Set(current);
      if (open) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  }
}