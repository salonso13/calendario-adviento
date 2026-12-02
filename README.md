# Nuestro Diciembre 🎄❤️

Calendario de Adviento interactivo y romántico de **31 días** (del 1 al 31 de diciembre), construido con Next.js, Tailwind CSS, Framer Motion, Turso (libSQL) y recordatorios diarios automáticos por Telegram a las **8:00 AM** (hora de España, `Europe/Madrid`).

---

## Características principales

- **31 puertas interactivas** (del 1 al 31 de diciembre) con diseño *Cozy & Romantic Christmas* y soporte responsive (móvil, tablet y escritorio).
- **4 estados visuales de tarjeta:**
  - **Bloqueado:** días futuros con candado y modal de cuenta atrás en tiempo real hasta las `00:00h` (`Europe/Madrid`) + pista íntima.
  - **Disponible Hoy:** resaltado dorado para la sorpresa del día actual.
  - **Disponible Atrasado:** días anteriores aún sin abrir, con invitación a descubrirlos.
  - **Abierto / Canjeado:** acceso al cupón con estética de carta postal y botón **"¡Cupón canjeado!"**.
- **Días especiales destacados:** Nochebuena (24), Navidad (25) y Nochevieja (31) ocupan 2 columnas en escritorio.
- **Filtros en tiempo real:** `Todos`, `Disponibles` y `Canjeados`.
- **Validación en servidor (`Europe/Madrid`):** impide abrir o canjear días futuros desde el cliente o Server Actions.
- **Modo Preview:** permite previsualizar todas las tarjetas sin bloqueo de fecha ni escritura real en Turso usando `?preview=<NEXT_PUBLIC_ADMIN_KEY>`.
- **Recordatorio diario por Telegram:** Vercel Cron Job a las 8:00 AM (`Europe/Madrid`) con resumen de progreso y un bloque `<code>` listo para copiar y reenviar por WhatsApp.

---

## Stack tecnológico

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Estilos y Animaciones:** Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion, Lucide React
- **Tipografías:** `Playfair Display`, `Plus Jakarta Sans`, `JetBrains Mono` (`next/font/google`)
- **Base de datos:** Turso (`@libsql/client`)
- **Automatización:** Vercel Cron Jobs (`vercel.json`) + Telegram Bot API

---

## Estructura del proyecto

```text
src/
├── app/
│   ├── actions.ts                          # Server Actions (openDayAction, redeemDayAction)
│   ├── api/cron/telegram-reminder/route.ts # Endpoint del Cron Job de Telegram
│   ├── globals.css                         # Estilos globales y tema Tailwind v4
│   ├── layout.tsx                          # Fuentes y metadatos
│   └── page.tsx                            # Página principal (Server Component)
├── components/
│   ├── AdventCalendar.tsx                  # Cuadrícula Bento, progreso y filtros
│   ├── CouponModal.tsx                     # Modal de cupón/carta canjeable
│   ├── DayIcon.tsx                         # Mapeo de iconos por día
│   └── LockedDayModal.tsx                  # Modal de día bloqueado con cuenta atrás en vivo
├── data/
│   └── days.ts                             # Contenido de los 31 días
└── lib/
    ├── date.ts                             # Helpers de fecha y cuenta atrás en Europe/Madrid
    └── db.ts                               # Cliente Turso e inicialización de days_progress
```

---

## Base de datos (Turso)

La tabla `days_progress` se crea y se siembra automáticamente con los 31 días la primera vez que se consulta la aplicación o el endpoint de cron:

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `day_number` | `INTEGER PRIMARY KEY` | Día del mes (`1` al `31`) |
| `is_opened` | `BOOLEAN DEFAULT FALSE` | Si la tarjeta ya fue abierta |
| `opened_at` | `TEXT` | Timestamp ISO de apertura |
| `is_redeemed` | `BOOLEAN DEFAULT FALSE` | Si el cupón fue marcado como canjeado |
| `redeemed_at` | `TEXT` | Timestamp ISO de canje |
| `reminder_sent` | `BOOLEAN DEFAULT FALSE` | Si ya se envió el recordatorio de Telegram de ese día |

---

## Variables de entorno

Crea un archivo `.env.local` en la raíz (ignorado por Git en `.gitignore`) o configúralas en Vercel:

```env
TURSO_DATABASE_URL="libsql://..."
TURSO_AUTH_TOKEN="..."
TELEGRAM_BOT_TOKEN="..."
TELEGRAM_CHAT_ID="..."
CRON_SECRET="..."
NEXT_PUBLIC_ADMIN_KEY="..."
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## Desarrollo local

Instala dependencias y arranca el servidor de desarrollo:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Modo Preview
Para probar todos los días sin esperar a su fecha y sin guardar cambios reales en Turso:

```text
http://localhost:3000?preview=sergio_preview_2026
```

### Verificación de código y build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Cron Job de Telegram y Despliegue en Vercel

El archivo `vercel.json` programa la ejecución diaria de `/api/cron/telegram-reminder`:

- **Horario:** `0 6 * * *` (6:00 UTC = **7:00 AM** en `Europe/Madrid` durante diciembre).
- **Seguridad:** exige `Authorization: Bearer <CRON_SECRET>` (enviado automáticamente por Vercel Cron) o `?secret=<CRON_SECRET>`.
- **Botón inline en Telegram:** cuando `NEXT_PUBLIC_APP_URL` es una URL pública (`https://...`), el mensaje incluye un botón inline para abrir la web directamente (Telegram no permite URLs `localhost` en botones inline).

### Pasos para desplegar en Vercel

1. Sube el repositorio a GitHub e impórtalo en **Vercel**.
2. En **Settings → Environment Variables**, añade todas las variables de entorno anteriores.
3. Cambia `NEXT_PUBLIC_APP_URL` a tu dominio real de producción (por ejemplo `https://nuestro-diciembre.vercel.app`).
4. Despliega el proyecto y prueba manualmente el recordatorio abriendo:

```text
https://tu-dominio.vercel.app/api/cron/telegram-reminder?secret=adviento_cron_secreto_2026&force=true
```
