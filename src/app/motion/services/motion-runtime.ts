import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { INTERACTIVE_SELECTOR } from '../constants/motion';
import { classifyInteractive } from '../utils/coverage';

const PRESSABLE_SELECTOR = [
  'button',
  'a[href]',
  'summary',
  '[role="button"]',
  '[role="link"]',
  '[role="tab"]',
  '[role="menuitem"]',
  '[role="option"]',
  'label:has(input[type="file"])',
  '.mk-upload',
  '.dropzone-preview',
].join(',');

@Injectable({ providedIn: 'root' })
export class MotionRuntime {
  private readonly document = inject(DOCUMENT);
  private started = false;
  private observer: MutationObserver | null = null;

  start(): void {
    if (this.started) {
      return;
    }
    this.started = true;
    this.stamp(this.document);
    this.bindPress();
    this.bindDropzones();
    this.observer = new MutationObserver(() => this.stamp(this.document));
    this.observer.observe(this.document.documentElement, {
      childList: true,
      subtree: true,
    });
  }

  stamp(root: ParentNode): void {
    const nodes = root.querySelectorAll(INTERACTIVE_SELECTOR);
    for (const node of nodes) {
      if (!(node instanceof HTMLElement) || node.dataset['mkFeedback']) {
        continue;
      }
      const kind = classifyInteractive(node);
      node.dataset['mkFeedback'] = kind;
      node.classList.add('mk-interactive');
      if (kind === 'button' || kind === 'link' || kind === 'disclosure') {
        node.classList.add('mk-interactive--press');
      }
    }

    const dropzones = root.querySelectorAll('.dropzone-preview, .mk-upload');
    for (const dropzone of dropzones) {
      if (dropzone instanceof HTMLElement) {
        dropzone.dataset['mkFeedback'] = 'upload';
        dropzone.dataset['mkKind'] = 'upload';
        dropzone.classList.add('mk-interactive');
      }
    }
  }

  private bindPress(): void {
    const view = this.document.defaultView;
    if (!view) {
      return;
    }

    const press = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const host = target.closest(PRESSABLE_SELECTOR);
      if (host instanceof HTMLElement) {
        host.classList.add('mk-interactive--pressed');
      }
    };

    const release = () => {
      this.document.querySelectorAll('.mk-interactive--pressed').forEach((node) => {
        node.classList.remove('mk-interactive--pressed');
      });
    };

    this.document.addEventListener('pointerdown', press, true);
    this.document.addEventListener('pointerup', release, true);
    this.document.addEventListener('pointercancel', release, true);
    view.addEventListener('blur', release);
  }

  private bindDropzones(): void {
    const hot = (event: Event, active: boolean) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const zone = target.closest('.dropzone-preview, .mk-upload');
      if (zone instanceof HTMLElement) {
        zone.classList.toggle('mk-interactive--hot', active);
      }
    };

    this.document.addEventListener('dragenter', (event) => hot(event, true), true);
    this.document.addEventListener('dragover', (event) => {
      hot(event, true);
      if (event.target instanceof Element && event.target.closest('.dropzone-preview, .mk-upload')) {
        event.preventDefault();
      }
    }, true);
    this.document.addEventListener('dragleave', (event) => hot(event, false), true);
    this.document.addEventListener('drop', (event) => hot(event, false), true);
  }
}
