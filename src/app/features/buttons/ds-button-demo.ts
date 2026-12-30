import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DsButtonDemoSpec, demoHostClass } from './button-demo.model';

@Component({
  selector: 'app-ds-button-demo',
  imports: [NgTemplateOutlet, MatButtonModule, MatIconModule],
  host: {
    class: 'ds-button-demo',
  },
  styles: `
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
    }
  `,
  template: `
    @let classes = hostClass();
    @switch (spec().style) {
      @case ('filled') {
        <button mat-flat-button type="button" [class]="classes" [disabled]="spec().disabled">
          <ng-container [ngTemplateOutlet]="label" />
        </button>
      }
      @case ('outlined') {
        <button mat-stroked-button type="button" [class]="classes" [disabled]="spec().disabled">
          <ng-container [ngTemplateOutlet]="label" />
        </button>
      }
      @default {
        <button mat-button type="button" [class]="classes" [disabled]="spec().disabled">
          <ng-container [ngTemplateOutlet]="label" />
        </button>
      }
    }

    <ng-template #label>
      <mat-icon aria-hidden="true">keyboard_double_arrow_left</mat-icon>
      @if (spec().rtl) {
        <span class="ds-button__text" lang="ar" dir="rtl">إجراء</span>
      } @else {
        <span class="ds-button__text">Button</span>
      }
      <mat-icon iconPositionEnd aria-hidden="true">keyboard_double_arrow_right</mat-icon>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DsButtonDemo {
  readonly spec = input.required<DsButtonDemoSpec>();

  hostClass(): string {
    return demoHostClass(this.spec());
  }
}