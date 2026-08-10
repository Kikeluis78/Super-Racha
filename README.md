
Fase de **maquetación (UX estática)**. No hay lógica de negocio, backend ni integración real con el SDK de World App: los botones de wallet e identidad son visuales.

- Pantalla de carga con barra de progreso (0 → 10).
- Home con caminito de la racha + botón Reclamar.
- `GameHeader` (avatar, ID de usuario, racha, monedas, puntos) y `GameFooter` persistentes.
- Design system 2D propio basado en tokens semánticos.

El avance detallado y los pendientes se llevan en [`checkin.md`](./checkin.md).

---

## Documentación del proyecto

| Documento | Contenido |
| --- | --- |
| [`protocolo.md`](./protocolo.md) | Reglas estrictas de desarrollo: tipado, estructura de carpetas, flujo de trabajo, estilos |
| [`checkin.md`](./checkin.md) | Control de lo hecho y lo pendiente, fase por fase |

---

## Arquitectura

```text
src/
  worldcoin/        -> integración con el SDK de World App (reservada)
  components/game/  -> componentes del juego
  components/ui/    -> primitivas de interfaz
  routes/           -> pantallas (file-based routing)
  lib/              -> utilidades puras
  hooks/            -> hooks reutilizables
  assets/           -> imágenes 3D y fondos
```

Diseño **mobile-first estricto**: contenedor `max-w-md`, áreas táctiles de 44 px mínimo y respeto de safe-areas. No se diseñan vistas de escritorio.

---

## Stack

- TanStack Start (React + TypeScript)
- Tailwind CSS
- Phaser (motor 2D, fase posterior)
- Next.js- Pharser.js

## Desarrollo local

Requiere Node.js y npm.

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

> Regla del proyecto: no ejecutar `build` sin autorización explícita. La verificación por defecto es la revisión de tipado.

