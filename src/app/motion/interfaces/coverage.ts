export type InteractiveKind =
  | 'button'
  | 'link'
  | 'field'
  | 'upload'
  | 'choice'
  | 'disclosure'
  | 'other';

export interface CoverageItem {
  kind: InteractiveKind;
  label: string;
  covered: boolean;
  reason: string;
}

export interface CoverageReport {
  path: string;
  total: number;
  covered: number;
  ratio: number;
  percent: number;
  meetsTarget: boolean;
  items: CoverageItem[];
  uncovered: CoverageItem[];
}
