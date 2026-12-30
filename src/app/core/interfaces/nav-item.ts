export type NavKind = 'material' | 'html';

export interface NavItem {
  path: string;
  label: string;
  icon: string;
  kicker: string;
  lede: string;
  kind: NavKind;
  className?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}
