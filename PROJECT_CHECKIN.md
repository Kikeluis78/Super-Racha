# SUPER RACHA — PROJECT CHECK-IN

## Fecha

2026-08-03

## Estado

En desarrollo

## Objetivo actual

Preparar Design System visual reutilizable + construir primera experiencia visual.

## Completado

* Plantilla Next.js + Phaser limpiada de demo
* Arquitectura base implementada
* Flujo de navegación actual:
  * LoadingScreen → Home (con input) → Levels
* Componentes React creados:
  * src/components/ui/Button.tsx
  * src/components/ui/Container.tsx
  * src/components/loading/LoadingScreen.tsx
  * src/components/home/Home.tsx
  * src/components/wallet/ConnectWallet.tsx (no usado en flujo actual)
  * src/components/levels/Levels.tsx
  * src/components/levels/LevelCard.tsx
* Configuración de niveles en src/config/rewards.ts
* Navegación gestionada en src/App.tsx
* Título e icono del navegador configurados en _document.tsx

### Design System - Fase 1

* CSS Custom Properties (tokens) añadidos a src/styles/globals.css:
  * Colores (primary, accent, background, surface, text, borders, glow)
  * Gradientes (primary, background, title, card, neon)
  * Tipografía (display, body, sizes, weights)
  * Spacing (xs, sm, md, lg, xl, 2xl, 3xl)
  * Border radius (sm, md, lg, xl, pill)
  * Shadows (sm, md, lg, xl)
  * Transitions (fast, base, slow)
  * Layout tokens (max-width, loading-bar, input, button)

* Estilos refactorizados para usar tokens:
  * Base styles (body, container, typography)
  * Button
  * Loading screen
  * Home
  * Wallet
  * Levels
  * Level card
  * Screen transitions
  * Responsive (mobile-first)

* Identidad centralizada:
  * src/config/app.ts - Constantes globales (APP_NAME, APP_TAGLINE, APP_TITLE_SUFFIX)
  * Componentes ahora usan referencias centralizadas en lugar de strings hardcodeados

* Efectos visuales:
  * Títulos con animación neon (gradient animado + glow)
  * data-text attribute para efectos CSS en títulos

* Verificaciones: TypeScript ✓, Build ✓

## Próximo paso

Continuar con componentes del Design System cuando sean necesarios.

## Pendiente

- [ ] Probar en navegador
- [ ] Probar en dispositivo móvil
- [ ] Decidir si usar Phaser o continuar con React para UI

## No tocar todavía

Wallet/Worldcoin, economía real, autenticación, lógica de negocio, Phaser (salvo decisión explícita).

## Contexto para el siguiente agente

El flujo actual es:
1. LoadingScreen (2 seg) → 2. Home (input deshabilitado + botón "Empezar") → 3. Levels (grid)

Los estilos están en src/styles/globals.css con tokens CSS.
La identidad de la app está centralizada en src/config/app.ts.

Reglas del proyecto en PROJECT_PROTOCOL.md.

## Reglas de actualización

Este archivo se actualiza al finalizar cada sesión o bloque de trabajo importante.
PROJECT_PROTOCOL.md contiene las reglas permanentes del proyecto.
PROJECT_CHECKIN.md contiene únicamente el estado actual y el contexto necesario para continuar.
