# Marco Polo — SPA de restaurante

SPA responsive (Angular 20 + TypeScript + SCSS) según la especificación del proyecto. Todo el código está en [`app/`](app).

## Puesta en marcha

```bash
cd app
npm install
npm start            # http://localhost:4200
npm test             # unitarias (Jasmine/Karma, Chrome headless)
npm run test:e2e     # E2E + accesibilidad (Playwright + axe, usa el Chrome instalado)
npm run build        # producción en app/dist
```

> Requiere Node ≥ 20.19 / 22.12 / 24. Angular 20 se eligió por compatibilidad con Node 24.11.
> En CI sin Chrome: `PW_CHANNEL=chromium npx playwright install chromium && npm run test:e2e`.

## Estructura

| Ruta | Vista |
|---|---|
| `/` `/quienes-somos` `/carta` `/reservas` `/contacto` | Las cinco vistas del MVP |
| `/aviso-legal` `/privacidad` `/cookies` | Marcadores de posición (texto pendiente de Legal/DPO) |
| `**` | 404 propia, con menú y footer |

`src/app/layout` (shell, sidebar, header, footer) · `pages/` · `shared/` (dish-card, formularios) · `core/` (config, datos, servicios, validadores).

## Qué cambiar con los datos reales del cliente

- **Datos del establecimiento, horarios, turnos, límite de comensales, redes y URL de API:** [`core/restaurant.config.ts`](app/src/app/core/restaurant.config.ts).
- **Carta, categorías y alérgenos:** [`core/menu.data.ts`](app/src/app/core/menu.data.ts). Todo el contenido actual es **de ejemplo**.
- **Identidad visual:** variables CSS en `src/styles.scss`, logo y hero en `public/`.

## Regla clave de reservas

Una reserva solo se muestra como **confirmada** si la API responde con éxito y `status: "confirmed"`. Sin `apiBaseUrl` (estado actual), o ante cualquier otra respuesta, la UI muestra **solicitud pendiente**. Contrato esperado: `POST {apiBaseUrl}/reservations` → `{ "status": "confirmed" | "pending", "reference"?: string }`; `POST {apiBaseUrl}/messages`; `GET {apiBaseUrl}/menu` → `{ categories, dishes }`.

## Fuera del MVP

Sistema real de reservas, envío de correos, disponibilidad, administración, pagos y contenido definitivo. Los textos legales y el tratamiento de datos personales deben revisarse con Legal y el Delegado de Protección de Datos antes de publicar.
