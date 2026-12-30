import {
  CommentItem,
  DtDetailViewModel,
  DtTimelineViewModel,
  HomeViewModel,
  IncidenceViewModel,
  PlaceholderModuleViewModel,
  RejectionItem,
  ShortageItem
} from '../models/home.model';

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
      { label: 'Línea de tiempo', route: 'timeline' },
      { label: 'Comentarios', route: 'comments' },
      { label: 'Faltantes', route: 'shortages' },
      { label: 'Rechazos', route: 'rejections' }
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
      { label: 'Línea de tiempo', route: 'timeline' },
      { label: 'Comentarios', route: 'comments' },
      { label: 'Faltantes', route: 'shortages' },
      { label: 'Rechazos', route: 'rejections' }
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
      { label: 'Línea de tiempo', route: 'timeline' },
      { label: 'Comentarios', route: 'comments' },
      { label: 'Faltantes', route: 'shortages' },
      { label: 'Rechazos', route: 'rejections' }
    ]
  }
};

export const DT_TIMELINE_DUMMY_DATA: Record<string, DtTimelineViewModel> = {
  DT34562: {
    id: 'DT34562',
    code: 'DT34562',
    client: 'Walmart CEDIS México',
    appointmentTitle: 'CITA CON CLIENTE',
    appointmentDate: '04/07/2026 07:00',
    appointmentStatus: '✓ A tiempo',
    nextActionLabel: 'Marcar: Espera descarga',
    steps: [
      { title: 'CDU', timestamp: '03/07 · 06:00', rightLabel: '8h 15min', state: 'done' },
      { title: 'Tránsito', timestamp: '03/07 · 14:15', rightLabel: '17h 50min', state: 'done' },
      { title: 'Llegó cliente', timestamp: '04/07 · 08:05', rightLabel: 'Completado', state: 'done' },
      { title: 'Espera rampa', timestamp: '04/07 · 08:05', rightLabel: 'Activo', state: 'active' },
      { title: 'Espera descarga', timestamp: 'Pendiente', rightLabel: 'Pendiente', state: 'pending' },
      { title: 'Descargando', timestamp: 'Pendiente', rightLabel: 'Pendiente', state: 'pending' }
    ]
  },
  DT34580: {
    id: 'DT34580',
    code: 'DT34580',
    client: 'Soriana CEDIS Toluca',
    appointmentTitle: 'CITA CON CLIENTE',
    appointmentDate: '05/07/2026 08:15',
    appointmentStatus: '✓ En ventana',
    nextActionLabel: 'Marcar: Finalizar descarga',
    steps: [
      { title: 'CDU', timestamp: '04/07 · 07:10', rightLabel: '6h 20min', state: 'done' },
      { title: 'Tránsito', timestamp: '04/07 · 13:30', rightLabel: '12h 10min', state: 'done' },
      { title: 'Llegó cliente', timestamp: '05/07 · 07:55', rightLabel: 'Completado', state: 'done' },
      { title: 'Descargando', timestamp: '05/07 · 08:20', rightLabel: 'Activo', state: 'active' }
    ]
  },
  DT34601: {
    id: 'DT34601',
    code: 'DT34601',
    client: 'OXXO CEDIS Querétaro',
    appointmentTitle: 'CITA CON CLIENTE',
    appointmentDate: '05/07/2026 09:00',
    appointmentStatus: '✓ A tiempo',
    nextActionLabel: 'Marcar: Llegó cliente',
    steps: [
      { title: 'CDU', timestamp: '05/07 · 03:00', rightLabel: '3h 00min', state: 'done' },
      { title: 'Tránsito', timestamp: '05/07 · 06:00', rightLabel: 'Activo', state: 'active' },
      { title: 'Llegó cliente', timestamp: 'Pendiente', rightLabel: 'Pendiente', state: 'pending' }
    ]
  }
};

export const DT_INCIDENCE_DUMMY_DATA: Record<string, IncidenceViewModel> = {
  DT34562: {
    id: 'DT34562',
    code: 'DT34562',
    client: 'Walmart CEDIS México',
    securityRisks: [
      { id: 'robbery', label: 'Robo' },
      { id: 'assault', label: 'Asalto' },
      { id: 'block', label: 'Bloqueo' },
      { id: 'extortion', label: 'Extorsión' },
      { id: 'other', label: 'Otro' }
    ],
    sheRisks: [
      { id: 'accident', label: 'Accidente' },
      { id: 'dangerous', label: 'Condición peligrosa' },
      { id: 'weather', label: 'Clima' },
      { id: 'other', label: 'Otro' }
    ]
  },
  DT34580: {
    id: 'DT34580',
    code: 'DT34580',
    client: 'Soriana CEDIS Toluca',
    securityRisks: [
      { id: 'robbery', label: 'Robo' },
      { id: 'assault', label: 'Asalto' },
      { id: 'block', label: 'Bloqueo' },
      { id: 'extortion', label: 'Extorsión' },
      { id: 'other', label: 'Otro' }
    ],
    sheRisks: [
      { id: 'accident', label: 'Accidente' },
      { id: 'dangerous', label: 'Condición peligrosa' },
      { id: 'weather', label: 'Clima' },
      { id: 'other', label: 'Otro' }
    ]
  },
  DT34601: {
    id: 'DT34601',
    code: 'DT34601',
    client: 'OXXO CEDIS Querétaro',
    securityRisks: [
      { id: 'robbery', label: 'Robo' },
      { id: 'assault', label: 'Asalto' },
      { id: 'block', label: 'Bloqueo' },
      { id: 'extortion', label: 'Extorsión' },
      { id: 'other', label: 'Otro' }
    ],
    sheRisks: [
      { id: 'accident', label: 'Accidente' },
      { id: 'dangerous', label: 'Condición peligrosa' },
      { id: 'weather', label: 'Clima' },
      { id: 'other', label: 'Otro' }
    ]
  }
};

export const DT_COMMENTS_DUMMY_DATA: Record<string, CommentItem[]> = {
  DT34562: [
    { author: 'Operador', text: 'Llegada al cliente, en espera de rampa.', timestamp: '04/07 08:10' },
    { author: 'Supervisor', text: 'Validar folio de acceso con caseta.', timestamp: '04/07 08:25' }
  ],
  DT34580: [{ author: 'Operador', text: 'Descarga en proceso sin incidencias.', timestamp: '05/07 08:45' }],
  DT34601: [{ author: 'Operador', text: 'Salida de CEDIS confirmada.', timestamp: '05/07 06:00' }]
};

export const DT_SHORTAGES_DUMMY_DATA: Record<string, ShortageItem[]> = {
  DT34562: [{ sku: 'SKU-1008', description: 'Leche Entera 1L', quantity: 12, reason: 'Faltante en descarga' }],
  DT34580: [],
  DT34601: [{ sku: 'SKU-2090', description: 'Refresco 600ml', quantity: 4, reason: 'Diferencia en conteo' }]
};

export const DT_REJECTIONS_DUMMY_DATA: Record<string, RejectionItem[]> = {
  DT34562: [{ sku: 'SKU-4510', description: 'Yogurt natural 1kg', quantity: 6, reason: 'Caducidad próxima' }],
  DT34580: [{ sku: 'SKU-3110', description: 'Galleta surtida', quantity: 8, reason: 'Empaque dañado' }],
  DT34601: []
};

export const PLACEHOLDER_MODULES: Record<string, PlaceholderModuleViewModel> = {
  reports: {
    title: 'Reportes',
    subtitle: 'Módulo en construcción (dummy)',
    message: 'Aquí se mostrarán indicadores e históricos operativos.'
  },
  maneuvers: {
    title: 'Maniobras',
    subtitle: 'Módulo en construcción (dummy)',
    message: 'Aquí se mostrarán políticas y tarifas de maniobra.'
  },
  docs: {
    title: 'Documentos',
    subtitle: 'Módulo en construcción (dummy)',
    message: 'Aquí se listarán documentos operativos descargables.'
  },
  chat: {
    title: 'Chat',
    subtitle: 'Módulo en construcción (dummy)',
    message: 'No incluye mensajería en esta POC; solo vista de demostración.'
  }
};
