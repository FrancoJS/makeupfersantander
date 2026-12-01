# Página pública Fer Santander — implementación y despliegue

Implementar en Astro la página aprobada (`design/pagina-publica/07-paleta-ajustada.html`) dentro de un monorepo npm,
con el contenido separado en datos, y desplegarla en GitHub Pages desde `FrancoJS/makeupfersantander` (público).

## Specs

- S1 — Monorepo: "Te recomiendo un solo repo (monorepo)". Estructura `apps/web` (Astro) ahora; `apps/admin`, `apps/api`, `packages/shared` se crean después, no ahora. npm workspaces (pnpm no está instalado).
- S2 — La página replica `design/pagina-publica/07-paleta-ajustada.html` (versión aprobada: "ya ahi me gusto mucho"), en desktop, tablet (≤1024px) y móvil (≤640px), con sus secciones en orden: Inicio + carrusel, Sobre mí, Looks y precios, Reseñas, Disponibilidad, Todos mis trabajos, Pie.
- S3 — "el contenido de Fer va en un archivo de datos aparte (servicios, reseñas, colores), no escrito dentro del HTML". Los colores salen de variables.
- S4 — Disponibilidad por día: "El calendario debe marcar todo el dia ocupado siempre ya que no atiene por horario sino que por dia"; un día pasa a ocupado "Con la primera cita del día". Estados: Libre / Ocupado / No atiende. Por ahora datos de ejemplo en el archivo de datos.
- S5 — Reseñas muestran "de donde vienen, por ejemplo, instagram, tiktok, etc".
- S6 — Despliegue en GitHub Pages, repo "FrancoJS/makeupfersantander, público", sin dominio propio "Por ahora no". URL esperada: https://francojs.github.io/makeupfersantander/
- S7 — "Quiero que este disponible para que mi pareja la vea desde su casa, ella me mandara los recursos y ahi los agregamos". El contenido de ejemplo se publica; la página lleva `noindex` hasta tener el contenido real.

## Tasks

- T1 — S1-S5, S7 — worker — monorepo + Astro app con datos separados, build verde — commit: pending
- T2 — S6 — inline — workflow de GitHub Actions para Pages — commit: pending
- T3 — S6, S7 — inline — crear repo remoto, push, habilitar Pages, verificar URL — commit: pending

## Log

- L1 — Usuario: "ya ahi me gusto mucho, armar el repo ahora para desplegarla en github pages"
- L2 — Decisiones: repo "FrancoJS/makeupfersantander, público"; contenido: "Quiero que este disponible para que mi pareja la vea desde su casa, ella me mandara los recursos y ahi los agregamos"; dominio: "Por ahora no".
- L3 — Diseño elegido: `design/pagina-publica/07-paleta-ajustada.html` (vistas generadas 05/06 vía `_build-views.py`). 01-04 son alternativas.
