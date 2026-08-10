# Checkin — Super Racha
> Última actualización: 2026-08-09 | Fase actual: **UX Estática**

---

## Objetivo del Juego
Mini app dentro del ecosistema World App donde los usuarios:
1. Conectan wallet y verifican identidad (World ID)
2. Entran al mapa de niveles y seleccionan su nivel actual
3. Reclaman recompensa diaria completando los 7 días de cada nivel
4. Acumulan monedas (sushis) según días de racha completados

## Flujo del Usuario
```
Carga → Onboarding (wallet + World ID) → Home (mapa de niveles) →
Nivel [id] (racha 7 días) → Reclamar recompensa
```

---

## Tabla de Niveles y Recompensas

| Nivel | Días de Racha | Recompensa (Sushis) | Bonus             |
|-------|--------------|---------------------|-------------------|
| 1     | 7 días       | 50                  | —                 |
| 2     | 7 días       | 70                  | —                 |
| 3     | 7 días       | 100                 | —                 |
| 4     | 7 días       | 200                 | Multiplicador 2x  |
| 5     | 7 días       | 300                 | Multiplicador 3x  |

> **Nota de diseño**: Todos los niveles tienen 7 días de racha (definido hoy).
> Los días por nivel del checkin anterior (10, 15, 40) quedan obsoletos.

---

## Estado Real del Proyecto — 2026-08-09

### ✅ Completado hoy

#### Pantalla de Carga (`LoadingScreen`)
- ✅ Barra de progreso 0 → 100
- ✅ Lluvia de monedas animada (20 monedas, delays escalonados)
- ✅ Fondo `background.png` del spinner
- ✅ Contador numérico grande visible
- ✅ Texto "Preparando tu experiencia…"
- ✅ Auto-avanza al onboarding al llegar a 100

#### Onboarding (`OnboardingScreen`)
- ✅ Fondo `fondoHome.png` con `backgroundSize: cover`, `backgroundPosition: top center`
- ✅ Subtítulo en la parte superior (debajo del logo de la imagen)
- ✅ StepCard 1: Conectar wallet (botón visual estático)
- ✅ StepCard 2: Verificar identidad con World ID (botón visual estático)
- ✅ Botón "Entrar al juego" (habilitado solo si ambos pasos listos)
- ✅ Flujo completo: carga → onboarding → home orquestado en `app/page.tsx`

#### Home — Mapa de Niveles (`App.tsx`)
- ✅ `GameBackground` — fondo cartoon japonés 100% CSS/SVG (sin imagen externa)
  - Cielo degradado, sol, nubes, montaña estilo Fuji, pasto, camino, río, torii, cerezos, pétalos, monedas bounce
- ✅ `GameHeader` persistente (ver detalle abajo)
- ✅ `GameFooter` persistente (ver detalle abajo)
- ✅ Título "Inicia tu racha ganadora." con estilo gold
- ✅ `StreakPath` — caminito de 5 niveles en zigzag

#### StreakPath (`src/components/game/StreakPath.tsx`)
- ✅ 5 nodos en zigzag (posiciones X: 50%, 20%, 80%, 20%, 80%)
- ✅ Líneas SVG diagonales punteadas entre nodos (dorado si done, gris si locked)
- ✅ Pin 📍 con animación bounce sobre el nodo actual
- ✅ Nodo `done` — círculo verde/gold con 🔥
- ✅ Nodo `current` — círculo dorado pulsante con 🔥 (pulse-ring)
- ✅ Nodo `locked` — círculo gris con 🔒 opaco
- ✅ Etiquetas "Nivel 1…5" en blanco con textShadow dorado
- ✅ Click en nodo `done` o `current` → navega a `/nivel/[id]`
- ✅ Click en nodo `locked` → deshabilitado (cursor not-allowed)

#### Array de Rachas (`src/lib/streak.ts`)
- ✅ Tipo `NodeState`: `"done" | "current" | "locked"`
- ✅ Interface `StreakNode`: `{ id, day, state, label? }`
- ✅ `STREAK_NODES`: array de 5 niveles, inicia en Nivel 1 `current`
- ✅ Comentarios explicando cómo avanzar manualmente (fase estática)

#### Hook `useStreak` (`src/hooks/useStreak.ts`)
- ✅ Expone: `nodes`, `currentNode`, `currentIndex`, `doneCount`, `total`
- ✅ `doneCount` alimenta el contador de racha en `GameHeader`

#### Página de Nivel (`app/nivel/[id]/page.tsx`)
- ✅ Ruta dinámica `/nivel/1`, `/nivel/2`… `/nivel/5`
- ✅ Mismo `GameBackground` cartoon
- ✅ `GameHeader` + `GameFooter` persistentes
- ✅ Botón "Volver" (router.back())
- ✅ Título "Nivel [id]" con estilo dorado
- ✅ Grilla 4 columnas de 7 tarjetas de días
- ✅ Estado done (✅ verde), current (🔥 dorado pulsante), locked (🔒 gris)
- ✅ Botón "Reclamar día 3" (visual estático)
- ⚠️ Los días están hardcodeados (día 3 = current) — pendiente lógica real

#### GameHeader (`src/components/game/GameHeader.tsx`)
- ✅ Avatar circular con fallback de inicial
- ✅ Nombre de usuario + ID debajo
- ✅ Stat de racha 🔥 (alimentado por `doneCount`)
- ✅ Stat de monedas 🪙 (hardcoded: 120 — pendiente lógica real)
- ✅ Stat de puntos ⭐ (hardcoded: 340 — pendiente lógica real)
- ✅ Props tipadas: `userId`, `userName`, `avatarUrl`, `streak`, `coins`, `points`
- ⚠️ Valores hardcodeados en todos los `<App>` y `<NivelPage>` — pendiente `usePlayer`

#### GameFooter (`src/components/game/GameFooter.tsx`)
- ✅ 4 botones: Home `/`, Niveles `/niveles`, Ranking, Perfil
- ✅ Activo resaltado en dorado según `usePathname()`
- ✅ Ranking y Perfil deshabilitados visualmente (sin ruta real)
- ⚠️ "Niveles" apunta a `/niveles` — esa ruta no existe, debería apuntar a `/`
  (el mapa de niveles ya está integrado en Home)
- ⚠️ Tipo `NavItem.href` solo acepta `"/" | "/niveles"` — necesita ampliarse cuando lleguen más rutas

#### Documentación
- ✅ `protocolo.md` actualizado con mapa completo de archivos y responsabilidades
- ✅ Sección "Dónde irá la lógica faltante" documentada
- ✅ `checkin.md` (este archivo) actualizado

---

## Discrepancias Encontradas (checkin anterior vs realidad)

| Lo que decía el checkin | Realidad actual |
|---|---|
| "Phaser instalado" | ❌ Phaser NO está instalado. Solo archivos `.ts` de escenas sin dependencia real |
| "Ruta `/niveles` con círculos reclamables" | ❌ Esa ruta no existe. El caminito está en Home (`/`) |
| "Componente `DailyReward` implementado" | ❌ No existe en el proyecto |
| "Temporizador de recompensa diaria (14h)" | ❌ No existe |
| "Badge de sesión activa/inactiva" | ❌ No existe en `GameHeader` actual |
| "Navegación desde Home → Recompensa" | ❌ No hay ruta de recompensa |
| Niveles con 10, 15, 40 días | ❌ Redefinido: todos los niveles tienen 7 días |

---

## ⏳ Pendientes UX — Lo que Falta Antes de Lógica Real

### Maquetación faltante

#### Array de Niveles / Recompensas (PRIORITARIO)
- [ ] Mover `STREAK_NODES` a incluir recompensa por nivel (`reward: number`)
- [ ] En `app/nivel/[id]/page.tsx`: mostrar la recompensa del nivel (ej: "50 sushis")
- [ ] Reemplazar "Reclamar día 3" hardcoded por texto dinámico según día actual
- [ ] Mostrar bonus/multiplicador si aplica (Nivel 4+)
- [ ] Tarjeta de resumen de recompensa al final de los 7 días

#### GameFooter — Corrección urgente
- [ ] Cambiar href de "Niveles" de `/niveles` a `/` (o eliminar ese tab, el mapa ya está en Home)
- [ ] Ampliar tipo `NavItem.href` para futuras rutas

#### Página Nivel (`/nivel/[id]`)
- [ ] Los 7 días deben derivar del `id` del nivel — no estar hardcodeados
- [ ] Comentar condicionales para lógica futura:
  ```tsx
  // TODO: lógica real → verificar si el usuario ya reclamó hoy
  // TODO: lógica real → verificar cooldown de 24h
  // TODO: lógica real → avanzar nodo en base de datos
  ```
- [ ] Mostrar recompensa total acumulada del nivel
- [ ] Estado visual "ya reclamado hoy" (botón deshabilitado + mensaje)

#### Componentes Faltantes
- [ ] `RewardSummary` — tarjeta de resumen al completar los 7 días del nivel
- [ ] `DailyReward` — modal o pantalla de recompensa diaria (existía en versión anterior, nunca se implementó)
- [ ] Estado "racha rota" — visual cuando el usuario perdió la racha

---

## ⏳ Pendientes Lógica Real (Fase Siguiente)

### Condicionales a Comentar en el Código (UX → Lógica)

Estos son los puntos exactos donde irá la lógica cuando llegue la fase de backend:

```
app/nivel/[id]/page.tsx
  → botón "Reclamar": verificar si ya reclamó hoy (cooldown 24h)
  → estado de los 7 días: leer de base de datos por userId + nivelId
  → avanzar día: PATCH /api/streak { userId, nivelId, day }

src/App.tsx
  → GameHeader coins/points: leer de usePlayer() → GET /api/player/:id
  → StreakPath nodos: leer de useStreak() con datos reales → GET /api/streak/:userId

app/page.tsx
  → onConnectWallet: llamar MiniKit SDK real
  → onVerify: llamar World ID verification real
  → sesión persistente: guardar en localStorage o cookie httpOnly
```

### Base de Datos
- [ ] `src/lib/db.ts` — cliente Supabase (recomendado)
- [ ] Tabla `players`: `id, worldId, username, coins, points, createdAt`
- [ ] Tabla `streaks`: `id, playerId, nivelId, daysCurrent, lastClaimedAt, completedAt`
- [ ] Tabla `rewards`: `id, playerId, nivelId, amount, claimedAt`

### Hooks Faltantes
- [ ] `usePlayer.ts` — datos del jugador desde API
- [ ] `useDailyReward.ts` — cooldown, elegibilidad, claim
- [ ] `useWorldcoin.ts` — SDK de MiniKit

### API Routes (Next.js)
- [ ] `app/api/player/route.ts` — GET perfil del jugador
- [ ] `app/api/streak/route.ts` — GET estado de racha, POST avanzar día
- [ ] `app/api/reward/route.ts` — POST reclamar recompensa

### Integración Worldcoin
- [ ] `src/worldcoin/sdk.ts` — inicializar MiniKit
- [ ] `src/worldcoin/verify.ts` — verificación World ID
- [ ] `src/worldcoin/wallet.ts` — wallet connection real

---

## Observaciones Estratégicas

1. **Racha rota**: Pendiente definir comportamiento:
   - Opción A: Reinicia el nivel desde día 1
   - Opción B: Pierde solo el nivel actual, conserva niveles completados
   - Opción C: Penalización de monedas, puede continuar

2. **Ventana de reclamo**: Pendiente definir:
   - ¿24h desde el último claim?
   - ¿Horario fijo (ej. 00:00 UTC)?

3. **GameFooter - tab "Niveles"**: El mapa de niveles está en Home (`/`).
   Decidir si el tab "Niveles" redirige a `/` o se elimina a favor de otro destino.

---

## Verificación de Tipado
```bash
# Pendiente ejecutar: tsc --noEmit
# Phaser genera errores de módulo no encontrado en src/components/game/scenes/*.ts
# → Solución pendiente: instalar phaser o agregar @ts-nocheck en esos archivos
```

## Próxima Acción Autorizada
> Completar UX faltante (recompensas en array, GameFooter corregido, comentarios de lógica)
> Luego: Fase de lógica real con Worldcoin + base de datos
