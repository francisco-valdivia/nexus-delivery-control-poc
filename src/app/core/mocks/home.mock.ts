import { DtDetailViewModel, HomeViewModel } from '../models/home.model';

export const HOME_DUMMY_DATA: HomeViewModel = {
  accountName: 'CASTORES',
  kpis: [
    { label: 'Alertas', value: '3', tone: 'danger' },
    { label: 'Promedio', value: '35h', tone: 'warning' },
    { label: 'Activos', value: '5', tone: 'ok' }
  ],
  dts: [
    {
      id: 'DT34562',
      code: 'DT34562',
      client: 'Walmart CEDIS México',
      status: 'EN ESPERA DE RAMPA',
      dotTone: 'danger',
      statusTone: 'warning'
    },
    {
      id: 'DT34580',
      code: 'DT34580',
      client: 'Soriana CEDIS Toluca',
      status: 'DESCARGANDO',
      dotTone: 'danger',
      statusTone: 'warning'
    },
    {
      id: 'DT34601',
      code: 'DT34601',
      client: 'OXXO CEDIS Querétaro',
      status: 'TRÁNSITO',
      dotTone: 'ok',
      statusTone: 'cyan'
    }
  ],
  navItems: [
    { label: 'DTs', active: true },
    { label: 'Reportes' },
    { label: 'Maniobras' },
    { label: 'Docs' },
    { label: 'Chat' }
  ]
};

export const DT_DETAIL_DUMMY_DATA: Record<string, DtDetailViewModel> = {
  DT34562: {
    id: 'DT34562',
    code: 'DT34562',
    client: 'Walmart CEDIS México',
    riskLabel: 'MEDIA',
    etaTitle: 'PENDIENTE DE ARRIBO',
    etaDate: '04/07/2026 07:00',
    etaMeta: 'Tolerancia: 1h · Centro UTC-6',
    statusLabel: 'Estatus',
    statusValue: 'ESPERA RAMPA',
    elapsedLabel: 'Tiempo',
    elapsedValue: '8h',
    boxesLabel: 'Cajas/Pallets',
    boxesValue: '650/5',
    lastMovementLabel: 'ÚLTIMO MOVIMIENTO',
    lastMovementValue: 'Llegó cliente',
    quickActions: [
      { label: 'Línea de tiempo' },
      { label: 'Comentarios' },
      { label: 'Faltantes' },
      { label: 'Rechazos' }
    ]
  },
  DT34580: {
    id: 'DT34580',
    code: 'DT34580',
    client: 'Soriana CEDIS Toluca',
    riskLabel: 'ALTA',
    etaTitle: 'PENDIENTE DE ARRIBO',
    etaDate: '05/07/2026 08:15',
    etaMeta: 'Tolerancia: 1h · Centro UTC-6',
    statusLabel: 'Estatus',
    statusValue: 'DESCARGANDO',
    elapsedLabel: 'Tiempo',
    elapsedValue: '5h',
    boxesLabel: 'Cajas/Pallets',
    boxesValue: '430/4',
    lastMovementLabel: 'ÚLTIMO MOVIMIENTO',
    lastMovementValue: 'Inicio de descarga',
    quickActions: [
      { label: 'Línea de tiempo' },
      { label: 'Comentarios' },
      { label: 'Faltantes' },
      { label: 'Rechazos' }
    ]
  },
  DT34601: {
    id: 'DT34601',
    code: 'DT34601',
    client: 'OXXO CEDIS Querétaro',
    riskLabel: 'BAJA',
    etaTitle: 'PENDIENTE DE ARRIBO',
    etaDate: '05/07/2026 09:00',
    etaMeta: 'Tolerancia: 1h · Centro UTC-6',
    statusLabel: 'Estatus',
    statusValue: 'TRÁNSITO',
    elapsedLabel: 'Tiempo',
    elapsedValue: '3h',
    boxesLabel: 'Cajas/Pallets',
    boxesValue: '720/6',
    lastMovementLabel: 'ÚLTIMO MOVIMIENTO',
    lastMovementValue: 'Salió del CEDIS',
    quickActions: [
      { label: 'Línea de tiempo' },
      { label: 'Comentarios' },
      { label: 'Faltantes' },
      { label: 'Rechazos' }
    ]
  }
};
