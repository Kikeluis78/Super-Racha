# src/worldcoin/

Carpeta reservada para todo lo que toque el ecosistema **World App / Worldcoin**.

## Propósito

Aislar aquí el SDK y su lógica, para que el resto del juego no dependa
directamente de la integración externa.

| Archivo | Rol |
| --- | --- |
| `types.ts` | Tipos del dominio (sesión, wallet, verificación). Sin `any`. |
| *(futuro)* `client.ts` | Inicialización del MiniKit / SDK. |
| *(futuro)* `session.ts` | Lectura y persistencia del estado de sesión. |

## Reglas

1. Ningún componente de UI importa el SDK directamente: solo desde esta carpeta.
2. Tipado estricto, prohibido `any`.
3. Hoy todo es **estático**: la UI muestra estados, no ejecuta transacciones.
