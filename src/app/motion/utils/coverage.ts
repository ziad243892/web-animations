import {
  COVERAGE_TARGET,
  INTERACTIVE_SELECTOR,
  MOTION_MAX_MS,
  MOTION_MIN_MS,
  VISUAL_TRANSITION_PROPS,
} from '../constants/motion';
import { CoverageItem, CoverageReport, InteractiveKind } from '../interfaces/coverage';

export function parseCssTimeToMs(value: string): number[] {
  return value
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      if (part.endsWith('ms')) {
        return Number.parseFloat(part);
      }
      if (part.endsWith('s')) {
        return Number.parseFloat(part) * 1000;
      }
      return Number.parseFloat(part);
    })
    .filter((amount) => Number.isFinite(amount));
}

export function hasTimedVisualTransition(
  transitionProperty: string,
  transitionDuration: string,
  reducedMotion = false,
): boolean {
  const properties = transitionProperty.split(',').map((part) => part.trim().toLowerCase());
  const durations = parseCssTimeToMs(transitionDuration);
  if (properties.length === 0 || durations.length === 0) {
    return false;
  }

  return properties.some((property, index) => {
    const duration = durations[index] ?? durations[0] ?? 0;
    const visual = VISUAL_TRANSITION_PROPS.some(
      (token) => property === token || property.startsWith(`${token}-`),
    );
    if (!visual) {
      return false;
    }
    if (reducedMotion) {
      return duration > 0;
    }
    return duration >= MOTION_MIN_MS && duration <= MOTION_MAX_MS;
  });
}

export function classifyInteractive(element: Element): InteractiveKind {
  const tag = element.tagName.toLowerCase();
  const type = element instanceof HTMLInputElement ? element.type : '';
  const role = element.getAttribute('role');

  if (tag === 'input' && type === 'file') {
    return 'upload';
  }
  if (element.classList.contains('dropzone-preview') || element.getAttribute('data-mk-kind') === 'upload') {
    return 'upload';
  }
  if (tag === 'a' || role === 'link') {
    return 'link';
  }
  if (
    tag === 'input' ||
    tag === 'textarea' ||
    tag === 'select' ||
    role === 'combobox' ||
    role === 'slider' ||
    element.getAttribute('contenteditable') === 'true'
  ) {
    return 'field';
  }
  if (
    type === 'checkbox' ||
    type === 'radio' ||
    role === 'checkbox' ||
    role === 'radio' ||
    role === 'switch'
  ) {
    return 'choice';
  }
  if (tag === 'summary' || role === 'tab') {
    return 'disclosure';
  }
  if (tag === 'button' || role === 'button' || role === 'menuitem' || role === 'option') {
    return 'button';
  }
  return 'other';
}

export function describeInteractive(element: Element): string {
  const labelled =
    element.getAttribute('aria-label') ||
    element.getAttribute('title') ||
    element.textContent?.replace(/\s+/g, ' ').trim() ||
    (element instanceof HTMLInputElement ? element.placeholder || element.name || element.type : '');
  const tag = element.tagName.toLowerCase();
  return labelled ? `${tag}: ${labelled.slice(0, 48)}` : tag;
}

export function isDisabledInteractive(element: Element): boolean {
  if (element instanceof HTMLButtonElement || element instanceof HTMLInputElement || element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement) {
    if (element.disabled) {
      return true;
    }
  }
  return element.getAttribute('aria-disabled') === 'true' || element.hasAttribute('disabled');
}

export function isVisiblyInteractive(element: HTMLElement): boolean {
  if (element.closest('[hidden], [aria-hidden="true"]')) {
    return false;
  }
  const style = element.ownerDocument.defaultView?.getComputedStyle(element);
  if (!style || style.display === 'none' || style.visibility === 'hidden') {
    return false;
  }
  const fileInput = element instanceof HTMLInputElement && element.type === 'file';
  if (fileInput) {
    return true;
  }
  const rect = element.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    return true;
  }
  // jsdom and pre-layout passes report empty boxes for connected nodes.
  return element.isConnected;
}

function readTransition(element: Element, reducedMotion: boolean): boolean {
  const view = element.ownerDocument.defaultView;
  if (!view) {
    return false;
  }
  const style = view.getComputedStyle(element);
  if (hasTimedVisualTransition(style.transitionProperty, style.transitionDuration, reducedMotion)) {
    return true;
  }
  const animationDurations = parseCssTimeToMs(style.animationDuration);
  return animationDurations.some((duration) =>
    reducedMotion ? duration > 0 : duration >= MOTION_MIN_MS && duration <= MOTION_MAX_MS,
  );
}

function hasMaterialRipple(element: Element): boolean {
  return Boolean(
    element.classList.contains('mat-mdc-button-base') ||
      element.closest('.mat-mdc-button-base, .mat-mdc-list-item, .mat-mdc-tab, .mat-mdc-chip, .mat-mdc-slide-toggle, .mat-mdc-checkbox, .mat-mdc-radio-button') ||
      element.querySelector('.mat-ripple, .mat-mdc-button-ripple, .mdc-button__ripple'),
  );
}

export function isCoveredInteractive(element: HTMLElement, reducedMotion = false): { covered: boolean; reason: string } {
  if (element.dataset['mkFeedback']) {
    return { covered: true, reason: `Library feedback: ${element.dataset['mkFeedback']}` };
  }
  if (hasMaterialRipple(element)) {
    return { covered: true, reason: 'Material ripple or state layer' };
  }
  if (readTransition(element, reducedMotion)) {
    return { covered: true, reason: 'Timed visual transition' };
  }

  const host = element.closest(
    'label, .mat-mdc-form-field, .mdc-text-field, .mat-mdc-slide-toggle, .mat-mdc-checkbox, .dropzone-preview, .file-upload-preview',
  );
  if (host instanceof HTMLElement && host !== element && readTransition(host, reducedMotion)) {
    return { covered: true, reason: 'Host surface transition' };
  }
  if (host instanceof HTMLElement && host.dataset['mkFeedback']) {
    return { covered: true, reason: `Host feedback: ${host.dataset['mkFeedback']}` };
  }

  return { covered: false, reason: 'No visual response in the 100–350ms window' };
}

export function collectInteractiveElements(root: ParentNode): HTMLElement[] {
  const nodes = Array.from(root.querySelectorAll(INTERACTIVE_SELECTOR));
  const unique = new Set<HTMLElement>();

  for (const node of nodes) {
    if (!(node instanceof HTMLElement)) {
      continue;
    }
    if (isDisabledInteractive(node) || !isVisiblyInteractive(node)) {
      continue;
    }
    unique.add(node);
  }

  return [...unique];
}

export function auditCoverage(root: ParentNode, path: string, reducedMotion = false): CoverageReport {
  const items: CoverageItem[] = collectInteractiveElements(root).map((element) => {
    const result = isCoveredInteractive(element, reducedMotion);
    return {
      kind: classifyInteractive(element),
      label: describeInteractive(element),
      covered: result.covered,
      reason: result.reason,
    };
  });

  const covered = items.filter((item) => item.covered).length;
  const total = items.length;
  const ratio = total === 0 ? 1 : covered / total;

  return {
    path,
    total,
    covered,
    ratio,
    percent: Math.round(ratio * 1000) / 10,
    meetsTarget: ratio > COVERAGE_TARGET,
    items,
    uncovered: items.filter((item) => !item.covered),
  };
}

export function mergeCoverageReports(reports: CoverageReport[], path = 'high-traffic'): CoverageReport {
  if (reports.length === 0) {
    return {
      path,
      total: 0,
      covered: 0,
      ratio: 0,
      percent: 0,
      meetsTarget: false,
      items: [],
      uncovered: [],
    };
  }

  const items = reports.flatMap((report) => report.items);
  const covered = items.filter((item) => item.covered).length;
  const total = items.length;
  const ratio = total === 0 ? 1 : covered / total;

  return {
    path,
    total,
    covered,
    ratio,
    percent: Math.round(ratio * 1000) / 10,
    meetsTarget: ratio > COVERAGE_TARGET,
    items,
    uncovered: items.filter((item) => !item.covered),
  };
}
