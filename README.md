# NEXUS Delivery Control POC (PWA)

POC de frontend móvil para demo con cliente.

## Alcance de esta iteración

- Pantalla única: **Mis DTs (home)**.
- Datos **dummy locales** (sin consumo de APIs).
- Aplicación **PWA** instalable en Android y iPhone.
- Publicación en **Azure Static Web Apps** con CI/CD por GitHub Actions.

## URL pública

- https://green-bush-0cc3a380f.6.azurestaticapps.net

## Requisitos

- Node.js 20+ (en este entorno se usó Node 22).
- npm 10+.
- Angular CLI 19.
- Cuenta de Azure con permisos para Static Web Apps.
- Cuenta de GitHub con permisos de repo/workflows.

## Ejecución local

```bash
npm install
npm start
```

Abrir: `http://localhost:4200`

## Build de producción

```bash
npm run build
```

Salida: `dist/nexus-delivery-control-poc/browser`

## Publicación en Azure (automática)

La app ya está conectada a GitHub y desplegada con workflow:

- `.github/workflows/azure-static-web-apps-green-bush-0cc3a380f.yml`

Flujo:

1. Hacer cambios en `main`.
2. Push al repo.
3. GitHub Actions construye y publica automáticamente.

Ver ejecuciones:

```bash
gh run list --limit 10
```

## Instalación en Android (Chrome)

1. Abrir la URL pública en Chrome.
2. Menú del navegador → **Instalar aplicación** / **Add to Home screen**.
3. Confirmar instalación.

## Instalación en iPhone (Safari)

1. Abrir la URL pública en Safari.
2. Botón **Compartir**.
3. Seleccionar **Añadir a pantalla de inicio**.
4. Confirmar.

## Nota para demo

- Esta POC no incluye autenticación, integración API ni operaciones transaccionales.
- Es una validación visual/UX del home en dispositivos móviles.
