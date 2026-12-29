export type Tone = 'danger' | 'warning' | 'ok' | 'cyan';

export interface KpiCard {
  label: string;
  value: string;
  tone: Tone;
}

export interface DtCard {
  id: string;
  code: string;
  client: string;
  status: string;
  dotTone: Tone;
  statusTone: Tone;
}

export interface DtDetailQuickAction {
  label: string;
}

export interface DtDetailViewModel {
  id: string;
  code: string;
  client: string;
  riskLabel: string;
  etaTitle: string;
  etaDate: string;
  etaMeta: string;
  statusLabel: string;
  statusValue: string;
  elapsedLabel: string;
  elapsedValue: string;
  boxesLabel: string;
  boxesValue: string;
  lastMovementLabel: string;
  lastMovementValue: string;
  quickActions: DtDetailQuickAction[];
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
