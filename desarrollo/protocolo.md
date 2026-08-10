# Protocolo de Desarrollo — Super Racha

## Reglas Estrictas del Proyecto

### 1. Prohibición de `any`
- **Nunca** usar `any` en TypeScript
- Siempre usar tipos explícitos o interfaces
- Usar `unknown` o tipos genéricos cuando sea necesario

### 2. Revisión de Tipado
- Antes de cualquier cambio, ejecutar `tsc --noEmit`
- No proceder si hay errores de tipado
- Tipado estricto habilitado en `tsconfig.json`

### 3. No ejecutar `build` sin autorización
- Desarrollo local: solo `npm run dev`
- Builds: requieren autorización explícita

### 4. Maquetación exclusiva para móvil
- Diseño mobile-first estricto
- Contenedor máximo: `max-w-md`
- Áreas táctiles mínimas: 44px
- Respetar safe-areas de iOS/Android
- No diseñar vistas de escritorio

### 5. Inmutabilidad de lo Creado
- No modificar rutas existentes sin autorización
- No cambiar estructura de carpetas establecida
- Documentar cambios en `checkin.md`

### 6. Flujo por Fases
1. Recibir instrucción
2. Implementar fase completa
3. Generar informe de cambios
4. Detallar errores detectados
5. Parar y esperar autorización

### 7. Tokens Semánticos
- Usar design system 2D propio
- Colores: variables CSS con nombres semánticos
- Tipografía: sistema escalable
- Espaciado: múltiplos de 4px

### 8. Stack Tecnológico
- Next.js 16 + TypeScript (App Router)
- Tailwind CSS v4
- Phaser 3 (fase posterior — aún no instalado)
- Lucide React (iconos)

### 9. Control de Versiones
- Commits significativos, mensajes descriptivos
- Una funcionalidad por commit
- No incluir archivos generados

---

## Arquitectura Real del Proyecto

> Estado actual: **Fase de maquetación estática**.
> No hay backend, no hay base de datos, no hay SDK real de Worldcoin.

---

### `app/` — Rutas de Next.js (App Router)

Cada archivo `page.tsx` dentro de `app/` es una pantalla navegable.

| Archivo | URL | Responsabilidad |
|---|---|---|
| `app/layout.tsx` | — | Shell global: `<html>`, fuentes, metadatos. Envuelve todas las páginas. |
| `app/page.tsx` | `/` | Punto de entrada: orquesta `LoadingScreen` → `OnboardingScreen` → `App` (Home). |
| `app/nivel/[id]/page.tsx` | `/nivel/1`, `/nivel/2`… | Pantalla de racha de 7 días para cada nivel. Recibe el ID por URL. |

**Aquí irá en fases futuras:**
- `app/api/` — endpoints del backend (lógica de negocio, base de datos)
- `app/perfil/page.tsx` — pantalla de perfil del usuario
- `app/ranking/page.tsx` — tabla de líderes

---

### `src/App.tsx` — Pantalla Home

Pantalla principal del juego después del onboarding. Contiene:
- `GameBackground` — fondo cartoon japonés
- `GameHeader` — barra superior con stats
- `StreakPath` — caminito de niveles interactivo
- `GameFooter` — barra de navegación inferior

---

### `src/components/game/` — Componentes del Juego

Componentes visuales específicos del juego Super Racha.

| Archivo | Responsabilidad |
|---|---|
| `GameHeader.tsx` | Barra superior persistente: avatar, nombre, racha 🔥, monedas 🪙, puntos. |
| `GameFooter.tsx` | Barra de navegación inferior persistente: Home, Mapa, Ranking, Perfil. |
| `GameBackground.tsx` | Fondo cartoon japonés en CSS/SVG puro: cielo, montaña, cerezos, torii, camino. Sin imágenes externas. |
| `LoadingScreen.tsx` | Pantalla de carga inicial con barra de progreso 0→10. Se muestra al entrar por primera vez. |
| `OnboardingScreen.tsx` | Pantalla de bienvenida: conectar wallet + verificar identidad (botones visuales estáticos). Fondo `fondoHome.png`. |
| `StreakPath.tsx` | Caminito zigzag de niveles con SVG, pin de ubicación animado 📍, nodos clickeables que navegan a `/nivel/[id]`. |
| `EventBus.ts` | Bus de eventos para comunicación entre escenas Phaser y React. Reservado para fase Phaser. |
| `main.ts` | Configuración del juego Phaser (canvas, escenas). Reservado para fase Phaser. |

**Aquí irán en fases futuras:**
- `RewardModal.tsx` — modal de premio al reclamar
- `DailyCheckIn.tsx` — lógica de check-in diario
- `CoinAnimation.tsx` — animación de monedas cayendo

---

### `src/components/game/scenes/` — Escenas Phaser

Escenas del motor 2D Phaser. **Reservadas para fase posterior** (Phaser aún no está instalado).

| Archivo | Responsabilidad |
|---|---|
| `Boot.ts` | Primera escena: carga assets mínimos antes del preloader. |
| `Preloader.ts` | Carga todos los assets del juego (imágenes, audio, sprites). |
| `MainMenu.ts` | Escena del menú principal con logo animado. |
| `Game.ts` | Escena principal del juego 2D. |
| `GameOver.ts` | Escena de fin de partida. |

---

### `src/components/ui/` — Primitivas de Interfaz

Componentes genéricos reutilizables, sin lógica de juego. Basados en Radix UI + Tailwind.

| Archivo | Responsabilidad |
|---|---|
| `button.tsx` | Botón con variantes (default, secondary, ghost…) y tamaños. |
| `avatar.tsx` | Avatar circular con fallback de iniciales. |
| `alert.tsx` | Alerta informativa con variantes. |
| `alert-dialog.tsx` | Diálogo modal de confirmación con Radix UI. |
| `accordion.tsx` | Acordeón expandible con Radix UI. |

**Aquí irán en fases futuras:**
- `modal.tsx` — modal genérico
- `toast.tsx` — notificaciones temporales
- `progress.tsx` — barra de progreso reutilizable

---

### `src/hooks/` — Hooks Reutilizables

Lógica de estado encapsulada, reutilizable entre componentes.

| Archivo | Responsabilidad |
|---|---|
| `useStreak.ts` | Lee `STREAK_NODES` de `src/lib/streak.ts` y expone: nodos, nodo actual, índice actual, conteo de completados. |
| `use-mobile.tsx` | Detecta si el viewport es móvil (`< 768px`). |

**Aquí irán en fases futuras:**
- `usePlayer.ts` — datos del jugador (nombre, monedas, puntos) desde la base de datos
- `useWorldcoin.ts` — integración real con el SDK de World App
- `useDailyReward.ts` — lógica de recompensa diaria y cooldown

---

### `src/lib/` — Utilidades Puras

Funciones y datos sin efectos secundarios, sin React.

| Archivo | Responsabilidad |
|---|---|
| `streak.ts` | **Fuente de verdad del caminito.** Define `StreakNode`, `NodeState` y el array `STREAK_NODES`. Para avanzar la racha se edita este archivo manualmente (fase estática). En fases futuras se reemplaza por datos de base de datos. |
| `utils.ts` | Función `cn()` para combinar clases Tailwind con `clsx` + `tailwind-merge`. |
| `error-capture.ts` | Captura de errores del cliente para reporteo. |
| `error-page.ts` | Utilidades para renderizar páginas de error. |
| `lovable-error-reporting.ts` | Reporte de errores a servicio externo (heredado). |

**Aquí irá en fases futuras:**
- `db.ts` — cliente de base de datos (ej: Supabase, PlanetScale, Turso)
- `api.ts` — funciones fetch tipadas para los endpoints del backend
- `rewards.ts` — cálculo de recompensas, multiplicadores, bonos

---

### `src/worldcoin/` — Integración World App SDK

**Reservada. No tocar hasta la fase de integración real.**

| Archivo | Responsabilidad |
|---|---|
| `types.ts` | Tipos de la sesión Worldcoin: `WorldSession`, `emptySession`, estados de wallet y verificación. |

**Aquí irá en fases futuras:**
- `sdk.ts` — inicialización y llamadas reales al SDK de MiniKit
- `verify.ts` — flujo de verificación de identidad con World ID
- `wallet.ts` — conexión y operaciones de wallet

---

### `src/types/` — Declaraciones de Tipos Globales

| Archivo | Responsabilidad |
|---|---|
| `css-modules.d.ts` | Declaración de módulos CSS para TypeScript. |

---

### `src/styles/` — Estilos Globales

| Archivo | Responsabilidad |
|---|---|
| `styles.css` | Design system principal: tokens semánticos CSS (colores, sombras, tipografía), clases utilitarias del juego (`text-outline`, `shadow-pop`, `pulse-ring`, `bg-flame-grad`, etc.). |
| `styles/globals.css` | Reset base y variables CSS globales. |

---

### `public/assets/` — Recursos Estáticos

| Carpeta | Contenido |
|---|---|
| `home/` | `fondoHome.png` (fondo OnboardingScreen), `fondoniveles.png` (fondo alternativo), `nodo.png` (nodo del caminito). |
| `spinner/` | `background.png`, `avatar.png`, `coin.png`, `coin1-4.png` (sprites de monedas), `coin.json` (animación Lottie/Phaser). |

---

## Dónde Irá la Lógica Faltante

### Base de datos
```
src/lib/db.ts           ← cliente (Supabase recomendado para World App)
app/api/streak/route.ts ← GET /api/streak   → leer racha del usuario
app/api/streak/route.ts ← POST /api/streak  → avanzar nodo, guardar fecha
app/api/reward/route.ts ← POST /api/reward  → entregar monedas/puntos
```

### Lógica de negocio
```
src/lib/rewards.ts      ← calcular recompensa según día y racha
src/hooks/usePlayer.ts  ← estado global del jugador (monedas, puntos, racha)
src/hooks/useDailyReward.ts ← cooldown de 24h, validar si ya reclamó hoy
```

### Integración Worldcoin
```
src/worldcoin/sdk.ts    ← inicializar MiniKit
src/worldcoin/verify.ts ← verificar con World ID (anti-bot)
src/worldcoin/wallet.ts ← operaciones de wallet real
```

---

## Workflow de Desarrollo

```
Usuario → Instrucción → Análisis → Implementación →
Verificación de tipado → Informe → Espera → Siguiente Fase
```

> Cada fase debe ser completa y autónoma antes de solicitar autorización para continuar.
