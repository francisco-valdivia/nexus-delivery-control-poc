import { HomeViewModel } from '../models/home.model';

export const HOME_DUMMY_DATA: HomeViewModel = {
  accountName: 'CASTORES',
  kpis: [
    { label: 'Alertas', value: '3', tone: 'danger' },
    { label: 'Promedio', value: '35h', tone: 'warning' },
    { label: 'Activos', value: '5', tone: 'ok' }
  ],
  dts: [
    {
      code: 'DT34562',
      client: 'Walmart CEDIS México',
      status: 'EN ESPERA DE RAMPA',
      dotTone: 'danger',
      statusTone: 'warning'
    },
    {
      code: 'DT34580',
      client: 'Soriana CEDIS Toluca',
      status: 'DESCARGANDO',
      dotTone: 'danger',
      statusTone: 'warning'
    },
    {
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
