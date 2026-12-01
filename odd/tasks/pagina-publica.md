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
- S8 — Diseño final: `design/pagina-publica/08-tipografia.html` ("llevemos todo al diseno final y pushea al repo"): tipografías Cormorant Garamond + Pinyon Script solo en *tuyo* y "Hola, soy Fernanda"; título "Un look que se siente tuyo"; subtítulo y presentación de Fernanda; botones estilo Champán; ubicación "Rancagua, Machalí y alrededores"; visor de fotos (galería y looks) con fondo claro; galería desde datos con "Ver más" y estados de pocos/ninguno. El control "Cantidad de trabajos" es solo de diseño y no se lleva al sitio.
- S9 — "Seria bueno que las resenas tambien sean tipo carrusel, porque asi hay varias y no solo 3": carrusel de reseñas (3 visibles en desktop, 2 en tablet, 1 en móvil), flechas y puntos, sin avance automático.
- S10 — "Tambien al disponibilidad deben poder elegirla hacia adelante, por ejemplo estamos en diciembre pero alguien quiere agendar para enero" / "ya dejemoslo 3 meses, me parece bien": mes actual + 2 siguientes, días pasados deshabilitados, primer día libre desde hoy, enlace "¿Tu fecha es más adelante?".

## Tasks

- [x] T1 — S1-S5, S7 — worker — monorepo + Astro app con datos separados, build verde — commit: 5ca0841
- [x] T2 — S6 — inline — workflow de GitHub Actions para Pages — commits: 5f37f26, e83753f (run 46726475233 verde)
- [x] T3 — S6, S7 — inline — crear repo remoto, push, habilitar Pages, verificar URL — https://francojs.github.io/makeupfersantander/ responde 200, assets 200, noindex presente

- [x] T4 — S8-S10, S2-S5, S7 — worker — llevar el diseño 08 al sitio Astro, build verde — commit: see T5
- [x] T5 — S6, S8 — inline — commit, push y verificar despliegue — 8d97bb1, run 46743819069 verde

## Log

- L1 — Usuario: "ya ahi me gusto mucho, armar el repo ahora para desplegarla en github pages"
- L2 — Decisiones: repo "FrancoJS/makeupfersantander, público"; contenido: "Quiero que este disponible para que mi pareja la vea desde su casa, ella me mandara los recursos y ahi los agregamos"; dominio: "Por ahora no".
- L4 — Verificación independiente (gentle-ai-verify): S1-S5, S7 pass; S6 pendiente de despliegue. Defectos corregidos en e83753f: actions a majors actuales (checkout v7, setup-node v7, upload-pages-artifact v5, deploy-pages v5), Node 24 en CI (Astro 7 exige >=22.23.4), carpeta apps/web/public/media. Pendientes bajos: colores derivados y textos de UI aún fijos en CSS/componentes.
- L5 — Review nativa: el candidato completo excedió el presupuesto de contexto (lockfile); la del commit de CI fue declinada por el usuario en el consentimiento.
- L3 — Diseño elegido: `design/pagina-publica/07-paleta-ajustada.html` (vistas generadas 05/06 vía `_build-views.py`). 01-04 son alternativas.
- L6 — Desplegado: https://francojs.github.io/makeupfersantander/ (HTTP 200, CSS y logo 200, robots noindex, captura 1440 coincide con 07).
- L7 — Usuario: "Genial, todo esto anotalo como referencia para despues y me gusto ahora el fondo llevemos todo al diseno final y pushea al repo". Notas en docs/notas-negocio.md.
- L8 — T4 entregado: diffs de píxeles contra 08 en 1440 y 390 sin diferencias salvo las intencionales (control de diseño no portado, carrusel, calendario de 3 meses); chequeos en navegador de visor, galería, carrusel y meses. OFL.txt con los copyright upstream.
- L9 — Desplegado 8d97bb1: título nuevo y "Un look que se siente" en la página publicada; fuentes, CSS y logo responden 200.
