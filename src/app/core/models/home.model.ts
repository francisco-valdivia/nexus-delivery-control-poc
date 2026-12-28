export type Tone = 'danger' | 'warning' | 'ok' | 'cyan';

export interface KpiCard {
  label: string;
  value: string;
  tone: Tone;
}

export interface DtCard {
  code: string;
  client: string;
  status: string;
  dotTone: Tone;
  statusTone: Tone;
}

export interface BottomNavItem {
  label: string;
  active?: boolean;
}

export interface HomeViewModel {
  accountName: string;
  kpis: KpiCard[];
  dts: DtCard[];
  navItems: BottomNavItem[];
}
