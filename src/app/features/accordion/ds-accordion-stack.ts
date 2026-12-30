import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { ACCORDION_BODY_EN, ACCORDION_TITLE_EN } from './accordion-demo.model';

const STACK_ITEMS = [
  {
    id: 'one',
    title: 'First panel',
    body: 'Material expansion uses a height transition on the panel body. Open multiple panels because this accordion has multi enabled.',
  },
  {
    id: 'two',
    title: 'Second panel',
    body: ACCORDION_BODY_EN,
  },
  {
    id: 'three',
    title: 'Third panel',
    body: 'The header shows the M3 hover and focus state layer while the chevron rotates with the built-in indicator animation.',
  },
] as const;

@Component({
  selector: 'app-ds-accordion-stack',
  imports: [MatExpansionModule],
  host: {
    class: 'ds-accordion-stack',
  },
  template: `
    <mat-accordion
      class="ds-accordion-group ds-accordion-group--stack"
      displayMode="flat"
      multi
    >
      @for (item of items; track item.id) {
        <mat-expansion-panel class="ds-accordion ds-accordion--icon-trailing">
          <mat-expansion-panel-header>
            <mat-panel-title class="ds-accordion__title">{{ item.title }}</mat-panel-title>
            <mat-panel-description class="ds-accordion-stack__hint">{{ item.id }}</mat-panel-description>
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

    .ds-accordion-stack__hint {
      flex-grow: 0;
      color: var(--ds-accordion-body);
      font-size: 0.75rem;
      font-weight: 400;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DsAccordionStack {
  readonly items = STACK_ITEMS;
}