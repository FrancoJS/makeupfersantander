# Notas de referencia — negocio, infraestructura y sistema

Notas tomadas durante el diseño de la página de Fer (diciembre 2026). Son referencia para decidir más adelante, no decisiones cerradas.
Los precios de mercado son los publicados por proveedores chilenos a fines de 2026: hay que revalidarlos antes de usarlos.

## Modelo de negocio

- Idea: vender **una mensualidad que incluya página + sistema (agenda)** a maquilladoras, empezando por amigas de Fer.
- Fer es el primer caso: no cobrarle; a cambio, usar su página como portafolio y pedirle un testimonio.
- Primeras 2–3 clientas: precio de lanzamiento a cambio de mostrar su página y recomendar.
- No se vende "una página", se vende una suscripción. Una sola plataforma/plantilla, cada maquilladora es un cliente más (`artist_id`).
- Argumento de venta: "te cuesta menos que un maquillaje social al mes" (un maquillaje social ≈ $35.000). Con una clienta extra al mes, se paga sola.
- No cobrar por hora: la clienta paga el resultado (página profesional, mantenida, que trae clientas). La plantilla reutilizada es margen, no motivo para bajar el precio.

### Precios de referencia (Chile, 2026)

| Concepto | Mercado | Propuesta |
|---|---|---|
| Página tipo landing / una página | $150.000 – $640.000 (freelance $100.000 – $200.000) | $250.000 – $400.000 (partida $300.000), 50% inicio / 50% al publicar, 2 rondas de cambios |
| Mantención mensual | $23.000 – $234.000 (mediana ≈ $70.000 con IVA) | $20.000 – $35.000: hosting, despliegue, hasta 4 cambios de contenido al mes, correcciones |
| Agendas (competencia) | AgendaPro Individual $15.900 + IVA; Fresha ≈ $5.900; Kenbria $25.000 + IVA | Competir por el paquete página + agenda, no por la agenda sola |

### Planes de suscripción propuestos

| Plan | Mensual | Incluye |
|---|---|---|
| Página | $15.000 – $20.000 | Página a su marca, hosting, 2–4 cambios de contenido al mes |
| Página + Agenda | $25.000 – $35.000 | Lo anterior + panel: agenda por día, disponibilidad pública automática, catálogo de servicios |
| Extras | aparte | Dominio propio, recordatorios automáticos por WhatsApp (la API cobra por conversación) |

- Instalación: $100.000 – $150.000, o $0 con compromiso de 12 meses.
- Ejemplo: 10 maquilladoras × $30.000 = $300.000/mes recurrentes, con costo de infraestructura de centavos a pocos dólares.
- Impuestos: con boleta de honorarios hay retención (≈ 15% en 2026, confirmar en el SII). Definir si el precio es líquido o bruto.
- Medir las horas reales de cada página para conocer el valor por hora.

### Captar clientas desde las páginas (pendiente)

- Agregar al final de cada página un crédito discreto del creador, por ejemplo: "Página y agenda creadas por <tu marca> · ¿Quieres una así? Escríbeme".
- Debajo del copyright del pie, en letra chica, sin competir con el WhatsApp de la maquilladora.
- Que lleve a tu propia página o WhatsApp con un mensaje prellenado, por ejemplo "Hola, vi la página de Fer Santander y quiero una para mi negocio", y con un parámetro para saber de qué página vino.
- Pedir permiso a cada clienta e incluirlo en las condiciones del plan (algunas pueden pagar un extra por quitarlo).
- Dejarlo configurable en los datos del sitio (`credit: { enabled, text, url }`), así sirve para todas las páginas de la plantilla.

Fuentes: agencialadodigital.com, tuwebchile.cl, nexacore.cl, amecode.cl, oportunidad.cl, agendapro.com/cl/planes, kenbria.com.

## Infraestructura

- Hoy: GitHub Pages (`https://francojs.github.io/makeupfersantander/`), repo público `FrancoJS/makeupfersantander`, monorepo npm (`apps/web` en Astro).
- Después: S3 + CloudFront. El mismo `dist/` sirve; cambiar `base` a `/` en `astro.config`, y el workflow pasa a `aws s3 sync` + invalidación de CloudFront con OIDC (sin claves guardadas).
- Costo estimado S3 + CloudFront: USD 0–1/mes para este tráfico (CloudFront tiene capa gratuita amplia; S3 centavos por GB). Presupuesto aceptable: hasta USD 5/mes. Configurar una alerta de AWS Budgets en USD 5.
- Dominio: no es obligatorio (github.io o cloudfront.net ya tienen HTTPS), pero conviene uno propio al pasar a S3 con contenido real (`.cl` o `.com`, ≈ USD 10–20/año). Route 53: USD 0.50/mes por zona.
- ACM (AWS Certificate Manager): certificado HTTPS gratis y con renovación automática para el dominio propio, conectado a CloudFront. Solo hace falta con dominio propio.
- Fotos: en el repo por ahora (reducidas a ~1600 px, Astro las optimiza). Videos fuera del repo (Cloudinary o S3). Cuando exista el panel, todo pasa a S3 (las subidas de la maquilladora no pueden ir a git).
- Un solo repo (monorepo): `apps/web` (página), luego `apps/admin` (panel, Angular), `apps/api` (NestJS), `packages/shared` (tipos y marca).

## Sistema (pendiente de definir con Fer)

- Disponibilidad por día completo: Libre / Ocupado / No atiende. Un día pasa a ocupado con la primera cita.
- La reserva se cierra por WhatsApp; ella confirma a mano.
- Atiende solo en Rancagua, Machalí y alrededores (VI Región, Chile).
- Modelo de datos inicial con `artist_id` en todas las tablas: artists, users, services, working_hours, time_off, clients, appointments (con `price_snapshot`), gallery_items, reviews (con `source`: instagram, tiktok, whatsapp, y link opcional).
- Página por maquilladora = plantilla + datos propios (marca, servicios, fotos, reseñas, agenda).
