export type DsButtonSize = 'lg' | 'md' | 'sm';
export type DsButtonStyle = 'filled' | 'outlined' | 'text';

export interface DsButtonDemoSpec {
  tone: string;
  size: DsButtonSize;
  style: DsButtonStyle;
  rtl: boolean;
  disabled: boolean;
}

export interface DsButtonDemoRow {
  sizeLabel: string;
  specs: DsButtonDemoSpec[];
}

export interface DsButtonStyleGroup {
  styleLabel: string;
  rows: DsButtonDemoRow[];
}

export interface DsButtonBoardSection {
  id: string;
  title: string;
  copy: string;
  toneCount: number;
  ltr: DsButtonStyleGroup[];
  rtl: DsButtonStyleGroup[];
  disabled: DsButtonDemoSpec[];
}

const STYLE_ORDER: { key: DsButtonStyle; label: string }[] = [
  { key: 'filled', label: 'Filled' },
  { key: 'outlined', label: 'Outlined' },
  { key: 'text', label: 'Text' },
];

const SIZE_ORDER: { key: DsButtonSize; label: string }[] = [
  { key: 'lg', label: 'Large' },
  { key: 'md', label: 'Medium' },
  { key: 'sm', label: 'Small' },
];

export const PRIMARY_TONES = ['primary', 'red-brown', 'navy', 'steel-blue', 'muted-indigo'] as const;
export const SECONDARY_TONES = ['secondary', 'olive', 'caramel', 'mint', 'maplewood'] as const;
export const DEFAULT_TONES = ['default', 'danger', 'accept'] as const;

function buildStyleGroups(tones: readonly string[], rtl: boolean): DsButtonStyleGroup[] {
  return STYLE_ORDER.map((style) => ({
    styleLabel: style.label,
    rows: SIZE_ORDER.map((size) => ({
      sizeLabel: size.label,
      specs: tones.map((tone) => ({
        tone,
        size: size.key,
        style: style.key,
        rtl,
        disabled: false,
      })),
    })),
  }));
}

function filledDisabledRow(tone: string, rtlFlags: boolean[]): DsButtonDemoSpec[] {
  return SIZE_ORDER.flatMap((size) =>
    rtlFlags.map((rtl) => ({
      tone,
      size: size.key,
      style: 'filled' as const,
      rtl,
      disabled: true,
    })),
  );
}

export function demoSpecKey(spec: DsButtonDemoSpec): string {
  return [spec.tone, spec.size, spec.style, spec.rtl ? 'rtl' : 'ltr', spec.disabled ? 'off' : 'on'].join('|');
}

export function demoHostClass(spec: DsButtonDemoSpec): string {
  const classes = ['ds-button', `ds-button--${spec.tone}`];
  if (spec.size === 'md') {
    classes.push('ds-button--md');
  }
  if (spec.size === 'sm') {
    classes.push('ds-button--sm');
  }
  return classes.join(' ');
}

export const BUTTON_BOARD_SECTIONS: DsButtonBoardSection[] = [
  {
    id: 'primary',
    title: 'Primary',
    copy: 'Button-Primary — five palettes, three sizes, filled / outlined / text, English and Arabic, plus Teal disabled.',
    toneCount: PRIMARY_TONES.length,
    ltr: buildStyleGroups(PRIMARY_TONES, false),
    rtl: buildStyleGroups(PRIMARY_TONES, true),
    disabled: filledDisabledRow('primary', [false, true]),
  },
  {
    id: 'secondary',
    title: 'Secondary',
    copy: 'Button-Secondary — Magenta, Olive, Caramel, Mint, and Maplewood with the same matrix as Primary.',
    toneCount: SECONDARY_TONES.length,
    ltr: buildStyleGroups(SECONDARY_TONES, false),
    rtl: buildStyleGroups(SECONDARY_TONES, true),
    disabled: filledDisabledRow('secondary', [false, true]),
  },
  {
    id: 'default',
    title: 'Default',
    copy: 'Button-Default — Default, Danger, and Accept variants, including Danger disabled states from the spec.',
    toneCount: DEFAULT_TONES.length,
    ltr: buildStyleGroups(DEFAULT_TONES, false),
    rtl: buildStyleGroups(DEFAULT_TONES, true),
    disabled: [
      ...filledDisabledRow('danger', [false, true]),
      {
        tone: 'danger',
        size: 'md',
        style: 'outlined',
        rtl: false,
        disabled: true,
      },
    ],
  },
];