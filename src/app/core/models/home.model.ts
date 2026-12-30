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
  route: string;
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

export type TimelineStepState = 'done' | 'active' | 'pending';

export interface TimelineStep {
  title: string;
  timestamp: string;
  rightLabel: string;
  state: TimelineStepState;
}

export interface DtTimelineViewModel {
  id: string;
  code: string;
  client: string;
  appointmentTitle: string;
  appointmentDate: string;
  appointmentStatus: string;
  nextActionLabel: string;
  steps: TimelineStep[];
}

export interface IncidenceOption {
  id: string;
  label: string;
}

export interface IncidenceViewModel {
  id: string;
  code: string;
  client: string;
  securityRisks: IncidenceOption[];
  sheRisks: IncidenceOption[];
}

export interface CommentItem {
  author: string;
  text: string;
  timestamp: string;
}

export interface ShortageItem {
  sku: string;
  description: string;
  quantity: number;
  reason: string;
}

export interface RejectionItem {
  sku: string;
  description: string;
  quantity: number;
  reason: string;
}

export interface PlaceholderModuleViewModel {
  title: string;
  subtitle: string;
  message: string;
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
