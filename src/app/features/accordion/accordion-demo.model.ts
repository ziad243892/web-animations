export type DsAccordionSize = 'lg' | 'md' | 'sm';
export type DsAccordionIconAlignment = 'trailing' | 'leading';

export interface DsAccordionDemoSpec {
  size: DsAccordionSize;
  expanded: boolean;
  iconAlignment: DsAccordionIconAlignment;
  rtl: boolean;
  disabled: boolean;
}

export interface DsAccordionDemoRow {
  sizeLabel: string;
  specs: DsAccordionDemoSpec[];
}

export interface DsAccordionBoardSection {
  id: string;
  title: string;
  copy: string;
  ltr: DsAccordionDemoRow[];
  rtl: DsAccordionDemoRow[];
  disabled: DsAccordionDemoSpec[];
}

const SIZE_ORDER: { key: DsAccordionSize; label: string }[] = [
  { key: 'lg', label: 'Large' },
  { key: 'md', label: 'Medium' },
  { key: 'sm', label: 'Small' },
];

const STATE_ORDER: { expanded: boolean; label: string }[] = [
  { expanded: false, label: 'Collapsed' },
  { expanded: true, label: 'Expanded' },
];

export const ACCORDION_TITLE_EN = 'Accordion Title';
export const ACCORDION_TITLE_AR = 'عنوان الأكورديون';

export const ACCORDION_BODY_EN =
  'The accordion component delivers large amounts of content in a small space through progressive disclosure. The user gets key details about the underlying content and can choose to expand that content within the constraints of the accordion.';

export const ACCORDION_BODY_AR =
  'يوفّر مكوّن الأكورديون طريقة لعرض كميات كبيرة من المحتوى ضمن مساحة صغيرة من خلال الإفصاح التدريجي. حيث يحصل المستخدم على معلومات أساسية عن المحتوى المُضمّن، ويمكنه اختيار توسيع هذا المحتوى ضمن حدود مكوّن الأكورديون.';

function buildLocaleRows(iconAlignment: DsAccordionIconAlignment, rtl: boolean): DsAccordionDemoRow[] {
  return SIZE_ORDER.map((size) => ({
    sizeLabel: size.label,
    specs: STATE_ORDER.map((state) => ({
      size: size.key,
      expanded: state.expanded,
      iconAlignment,
      rtl,
      disabled: false,
    })),
  }));
}

function disabledSpecs(iconAlignment: DsAccordionIconAlignment): DsAccordionDemoSpec[] {
  return SIZE_ORDER.flatMap((size) =>
    [false, true].map((rtl) => ({
      size: size.key,
      expanded: false,
      iconAlignment,
      rtl,
      disabled: true,
    })),
  );
}

export function demoSpecKey(spec: DsAccordionDemoSpec): string {
  return [
    spec.size,
    spec.iconAlignment,
    spec.expanded ? 'open' : 'closed',
    spec.rtl ? 'rtl' : 'ltr',
    spec.disabled ? 'off' : 'on',
  ].join('|');
}

export function demoHostClass(spec: DsAccordionDemoSpec): string {
  const classes = ['ds-accordion', `ds-accordion--icon-${spec.iconAlignment}`];
  if (spec.size === 'lg') {
    classes.push('ds-accordion--lg');
  }
  if (spec.size === 'sm') {
    classes.push('ds-accordion--sm');
  }
  return classes.join(' ');
}

export const ACCORDION_MATRIX_COLS = STATE_ORDER.length;

export const ACCORDION_BOARD_SECTIONS: DsAccordionBoardSection[] = [
  {
    id: 'trailing',
    title: 'Trailing icon',
    copy: 'Chevron sits on the trailing edge — LTR right, RTL left — across large, medium, and small headers with collapsed and expanded bodies.',
    ltr: buildLocaleRows('trailing', false),
    rtl: buildLocaleRows('trailing', true),
    disabled: disabledSpecs('trailing'),
  },
  {
    id: 'leading',
    title: 'Leading icon',
    copy: 'Chevron leads the title at the inline-start for both English and Arabic, with the same size and disclosure matrix.',
    ltr: buildLocaleRows('leading', false),
    rtl: buildLocaleRows('leading', true),
    disabled: disabledSpecs('leading'),
  },
];