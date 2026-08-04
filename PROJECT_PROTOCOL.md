SUPER RACHA — PROJECT PROTOCOL
============================================================

## 1. PROPÓSITO DEL PROYECTO

Super Racha es una aplicación web gamificada construida sobre:

- Next.js
- React
- TypeScript
- Phaser

El producto tendrá una experiencia visual inspirada en videojuegos
móviles 2D.

No es un videojuego 3D.

La interfaz será completamente 2D.

Los futuros assets pueden tener apariencia o renderizado 3D,
pero serán imágenes/recursos 2D integrados dentro de una interfaz 2D.

El objetivo principal es crear una experiencia:

- visual
- dinámica
- amigable
- profesional
- clara
- responsive
- orientada principalmente a dispositivos móviles
- con lenguaje visual de videojuego

============================================================
## 2. REGLA FUNDAMENTAL PARA CUALQUIER AGENTE O IA
============================================================

Antes de realizar cualquier tarea:

1. Leer PROJECT_PROTOCOL.md.
2. Leer PROJECT_CHECKIN.md.
3. Inspeccionar únicamente la parte del proyecto relacionada
   con la tarea.
4. Identificar los archivos que realmente necesitan modificarse.
5. No modificar archivos fuera del alcance.
6. No instalar dependencias sin autorización.
7. No cambiar la arquitectura sin autorización.
8. No inventar APIs, SDKs, endpoints, contratos o integraciones.
9. No realizar refactorizaciones no relacionadas con la tarea.
10. Mantener los cambios pequeños, controlados y verificables.

Si existe incertidumbre arquitectónica importante:

NO improvisar.

Reportar el problema antes de realizar cambios estructurales.

============================================================
## 3. DOCUMENTOS DEL PROYECTO
============================================================

### PROJECT_PROTOCOL.md

Es el documento de reglas permanentes.

Define:

- arquitectura
- tecnologías
- estándares
- diseño
- rendimiento
- proceso de desarrollo
- reglas de código
- reglas de integración
- reglas de Git
- reglas de pruebas
- reglas para agentes de IA

No utilizarlo como bitácora.

No registrar aquí avances diarios.

### PROJECT_CHECKIN.md

Es la bitácora de continuidad.

Registra:

- estado actual
- trabajo completado
- cambios realizados
- verificaciones
- problemas pendientes
- decisiones recientes
- próximo paso

Debe actualizarse al finalizar cada bloque importante de trabajo.

No reemplaza a PROJECT_PROTOCOL.md.

No convertir PROJECT_CHECKIN.md en un segundo protocolo.

============================================================
## 4. TECNOLOGÍAS
============================================================

Tecnologías principales:

- Next.js
- React
- TypeScript
- Phaser
- CSS

Respetar las versiones actualmente instaladas.

No actualizar versiones sin autorización explícita.

No instalar nuevas tecnologías únicamente porque puedan resultar
convenientes.

============================================================
## 5. TYPESCRIPT
============================================================

Reglas obligatorias:

- NO utilizar `any`.
- Mantener TypeScript estricto.
- Utilizar tipos explícitos y seguros.
- Evitar casts innecesarios.
- No utilizar casts para ocultar errores.
- No desactivar strict.
- No eliminar tipos para resolver errores.
- No ignorar errores de TypeScript.

============================================================
## 6. DEPENDENCIAS
============================================================

NO instalar librerías automáticamente.

Antes de agregar una dependencia:

1. Comprobar si ya existe una solución utilizando las
   tecnologías actuales.
2. Determinar si realmente es necesaria.
3. Evaluar el impacto en rendimiento.
4. Verificar compatibilidad con las versiones actuales.
5. Solicitar autorización antes de instalarla.

Priorizar una aplicación ligera.

El equipo de desarrollo trabaja con recursos limitados.

Evitar dependencias innecesarias.

No instalar frameworks visuales adicionales sin autorización.

============================================================
## 7. ARQUITECTURA GENERAL
============================================================

Next.js + React serán responsables principalmente de:

- estructura
- páginas
- navegación
- componentes
- interfaz
- layout
- formularios
- estados visuales
- experiencia de usuario

Phaser será responsable únicamente de elementos que realmente
obtengan beneficio de un motor de juego:

- escenas
- efectos
- partículas
- animaciones complejas
- elementos interactivos específicos
- comportamiento propio de juego

NO convertir toda la aplicación en Phaser.

NO crear una Scene de Phaser para cada componente de UI.

La apariencia de videojuego no implica que toda la interfaz deba
estar construida en Phaser.

============================================================
## 8. DISEÑO VISUAL
============================================================

La identidad visual de Super Racha estará inspirada en interfaces
de videojuegos móviles 2D.

Características principales:

- colores vivos
- gradientes
- volumen
- profundidad visual
- sombras
- bordes definidos
- esquinas redondeadas
- brillos/highlights
- botones grandes
- elementos táctiles
- tarjetas
- paneles
- barras de progreso
- indicadores de estado
- feedback visual
- animaciones moderadas

La interfaz debe sentirse como un juego móvil, pero mantener
calidad profesional de aplicación web.

Las referencias visuales externas se utilizan únicamente para
definir el lenguaje visual.

NO copiar:

- logos
- personajes
- ilustraciones
- assets
- marcas
- diseños propietarios

Super Racha debe desarrollar su propia identidad visual.

============================================================
## 9. INTERFAZ 2D
============================================================

La aplicación será 2D.

No desarrollar una interfaz 3D.

Los assets futuros pueden tener:

- renderizado 3D
- apariencia 3D
- personajes 3D renderizados
- objetos 3D renderizados

pero serán tratados como recursos visuales 2D dentro de la interfaz.

La interfaz no debe depender de un motor 3D.

============================================================
## 10. DESIGN SYSTEM
============================================================

Crear una base visual reutilizable.

Los estilos no deben repetirse arbitrariamente en cada componente.

Centralizar progresivamente:

- colores
- fondos
- superficies
- bordes
- sombras
- radios
- espaciado
- tipografía
- tamaños de texto
- transiciones
- estados interactivos

La identidad visual inicial será provisional.

Debe poder cambiarse posteriormente sin reconstruir toda la interfaz.

============================================================
## 11. COMPONENTES REUTILIZABLES
============================================================

La arquitectura deberá permitir componentes reutilizables.

Ejemplos:

- GameButton
- GameCard
- GamePanel
- GameBadge
- GameProgressBar
- GameLevelCard
- GameReward
- GameSpinner
- GameHeader
- GameModal
- GameNotification

No crear todos estos componentes automáticamente.

Crear solamente los necesarios para cada etapa.

Cada componente debe tener una responsabilidad clara.

Evitar componentes gigantes.

Evitar abstracciones innecesarias.

============================================================
## 12. EXPERIENCIA DE USUARIO
============================================================

La experiencia principal debe desarrollarse pensando primero
en dispositivos móviles.

Flujo inicial previsto:

LoadingScreen
      ↓
Home
      ↓
Connect Wallet
      ↓
Levels

Durante la etapa de maquetación:

- LoadingScreen será visual.
- Connect Wallet será únicamente interfaz.
- Levels será únicamente interfaz.
- Las recompensas serán datos de prueba.
- No habrá autenticación real.
- No habrá conexión real de wallet.

La UX debe probarse continuamente en dispositivos móviles.

============================================================
## 13. MOBILE-FIRST
============================================================

La aplicación debe desarrollarse con prioridad móvil.

Debe funcionar correctamente en:

- Android
- iOS
- móvil vertical
- tablet
- escritorio

El diseño debe ser responsive.

No diseñar primero una experiencia de escritorio y adaptarla
al final.

La experiencia móvil debe verificarse desde las primeras etapas.

============================================================
## 14. PRUEBAS EN DISPOSITIVO REAL
============================================================

La aplicación debe poder probarse continuamente desde un teléfono.

No esperar hasta el final para realizar pruebas móviles.

Después de cada bloque importante:

1. Probar en navegador de escritorio.
2. Probar en dispositivo móvil cuando sea posible.
3. Comprobar layout.
4. Comprobar interacción táctil.
5. Comprobar tamaños de botones.
6. Comprobar textos.
7. Comprobar overflow.
8. Comprobar rendimiento visual.
9. Comprobar orientación móvil.

El objetivo es evitar desarrollar toda la aplicación dos veces.

============================================================
## 15. DESARROLLO LOCAL
============================================================

Durante el desarrollo se utilizará el servidor local del proyecto.

La aplicación debe poder visualizarse desde el teléfono dentro
de la misma red local cuando la configuración del entorno lo permita.

No asumir que `localhost` del ordenador es accesible directamente
desde el teléfono.

Cuando sea necesario, utilizar una configuración de desarrollo
que permita acceder al servidor mediante la IP local del equipo.

No instalar herramientas adicionales para ello sin autorización.

============================================================
## 16. GIT Y CONTROL DE VERSIONES
============================================================

El proyecto deberá mantenerse preparado para utilizar Git y
un repositorio remoto.

Git será utilizado como:

- control de versiones
- historial de cambios
- recuperación de estados
- respaldo del código
- seguimiento del desarrollo

No realizar commits automáticamente sin autorización.

No realizar push automáticamente sin autorización.

Los commits deberán representar cambios concretos y comprensibles.

Evitar commits gigantes que mezclen funcionalidades no relacionadas.

Antes de subir cambios importantes, verificar que el proyecto
funciona correctamente.

El repositorio remoto se configurará posteriormente.

============================================================
## 17. FASE DE MAQUETACIÓN
============================================================

La primera etapa prioriza:

1. Arquitectura.
2. Design System.
3. UI.
4. UX.
5. Responsive.
6. Animaciones.
7. Feedback visual.
8. Navegación.
9. Estados visuales.
10. Pruebas móviles.

Durante esta etapa NO implementar:

- Wallet real
- World ID real
- autenticación real
- pagos reales
- claims reales
- contratos
- token real
- economía real
- distribución real de recompensas

Primero debe existir una interfaz y experiencia de usuario
completamente funcional a nivel visual.

============================================================
## 18. ASSETS
============================================================

Los assets finales serán incorporados posteriormente.

Durante la etapa de maquetación NO es necesario disponer de
las imágenes finales.

Se puede utilizar:

- CSS
- formas
- gradientes
- sombras
- SVG simples
- placeholders mínimos

No descargar assets externos innecesariamente.

No generar una biblioteca de imágenes ficticias si no es necesaria.

Cuando los assets definitivos estén disponibles, se incorporarán
sin reconstruir la arquitectura de UI.

============================================================
## 19. NIVELES Y RECOMPENSAS
============================================================

Valores provisionales actuales:

Nivel 1:
7 días
50/60 Sushis

Nivel 2:
15 días
100/120 Sushis

Nivel 3:
25 días
700 Sushis

Nivel 4:
31 días
2,000 Sushis

Estos valores son exclusivamente de prueba.

No son la economía definitiva.

No implementar lógica financiera basada definitivamente en estos
valores.

Los niveles y recompensas deben mantenerse centralizados y
tipados para poder modificarlos posteriormente.

============================================================
## 20. WORLD / WORLDCOIN
============================================================

La integración con World/Worldcoin se realizará posteriormente.

Podrá incluir, según las necesidades definitivas del proyecto:

- autenticación
- World ID o mecanismo oficial correspondiente
- wallet
- identificación de usuario
- pagos
- cobros
- transferencias
- claims
- reclamación de recompensas
- distribución de recompensas
- gestión de Sushis
- verificación de acciones necesarias para obtener recompensas
- integración con los servicios oficiales correspondientes

REGLAS:

- No implementar integración real durante la maquetación.
- No instalar SDKs sin autorización.
- Utilizar documentación y SDKs oficiales.
- No inventar APIs.
- No inventar contratos.
- No inventar endpoints.
- No inventar flujos de autenticación.
- No almacenar secretos en código.
- No implementar contratos antes de definir la arquitectura
  correspondiente.
- No implementar token real antes de definir la economía.
- No implementar claims reales antes de completar las etapas
  anteriores.

============================================================
## 21. ORDEN DE DESARROLLO
============================================================

Orden previsto:

FASE 1
Arquitectura + Design System

FASE 2
LoadingScreen

FASE 3
Home

FASE 4
Connect Wallet — únicamente UI

FASE 5
Grid de niveles

FASE 6
Progreso y rachas

FASE 7
Recompensas visuales

FASE 8
Estados bloqueado / disponible / completado

FASE 9
Animaciones y feedback

FASE 10
Responsive y pruebas móviles

FASE 11
Pruebas generales de UX

FASE 12
Incorporación de assets finales

FASE 13
PWA

FASE 14
Integración oficial de World/Worldcoin

FASE 15
Autenticación

FASE 16
Wallet / pagos

FASE 17
Contrato / token

FASE 18
Claims y reclamación de recompensas

FASE 19
Economía definitiva

No saltar directamente a fases posteriores sin necesidad.

============================================================
## 22. RENDIMIENTO
============================================================

Priorizar rendimiento debido a los recursos limitados del equipo.

Evitar:

- dependencias innecesarias
- renders innecesarios
- animaciones pesadas
- assets excesivamente grandes
- código duplicado
- procesos innecesarios
- efectos visuales excesivos

La estética no debe comprometer el rendimiento.

============================================================
## 23. CAMBIOS CONTROLADOS
============================================================

Cada tarea debe ser pequeña y verificable.

No realizar simultáneamente varias tareas independientes.

No modificar código no relacionado.

No refactorizar "de paso".

No cambiar arquitectura sin autorización.

No eliminar archivos sin autorización.

No crear archivos duplicados.

============================================================
## 24. VERIFICACIÓN
============================================================

Después de cada bloque importante:

1. Revisar TypeScript.
2. Revisar imports.
3. Revisar referencias.
4. Ejecutar las comprobaciones disponibles.
5. Comprobar build cuando corresponda.
6. Probar visualmente.
7. Probar en móvil cuando corresponda.
8. Informar errores pendientes.

Nunca ocultar errores.

============================================================
## 25. PRINCIPIO DE DESARROLLO
============================================================

MENOS CÓDIGO.
MENOS DEPENDENCIAS.
MENOS CAMBIOS.
MÁS CLARIDAD.
MÁS REUTILIZACIÓN.
MÁS RENDIMIENTO.
MÁS CONTROL.

Preferir soluciones sencillas y mantenibles.

No introducir complejidad sin una razón concreta.

============================================================
## 26. REGLA FINAL PARA AGENTES DE IA
============================================================

Cualquier agente que continúe este proyecto debe poder entenderlo
sin depender de conversaciones anteriores.

Por eso:

PROJECT_PROTOCOL.md = reglas permanentes.

PROJECT_CHECKIN.md = estado actual.

Ambos documentos deben utilizarse conjuntamente antes de continuar
el desarrollo.

El agente debe respetar las decisiones existentes y continuar desde
el estado registrado en PROJECT_CHECKIN.md.

FIN DEL PROTOCOLO.
