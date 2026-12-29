export const MOTION_MIN_MS = 100;
export const MOTION_MAX_MS = 350;
export const COVERAGE_TARGET = 0.95;

export const MOTION_DURATION = {
  press: 120,
  hover: 160,
  focus: 140,
  state: 220,
  enter: 280,
  exit: 200,
} as const;

export const INTERACTIVE_SELECTOR = [
  'button',
  'a[href]',
  'input:not([type="hidden"])',
  'textarea',
  'select',
  'summary',
  '[role="button"]',
  '[role="link"]',
  '[role="tab"]',
  '[role="menuitem"]',
  '[role="checkbox"]',
  '[role="switch"]',
  '[role="radio"]',
  '[role="option"]',
  '[role="slider"]',
  '[role="combobox"]',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
  '.dropzone-preview',
].join(',');

export const VISUAL_TRANSITION_PROPS = [
  'all',
  'transform',
  'opacity',
  'filter',
  'color',
  'background',
  'background-color',
  'border-color',
  'border',
  'box-shadow',
  'outline',
  'outline-color',
  'text-decoration-thickness',
  'gap',
] as const;
