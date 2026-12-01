/**
 * All of Fer's content lives here (S3). Components only render this object.
 *
 * Keep it a plain, JSON-serializable object (no functions, no Dates, no class
 * instances) so it can later be served by an API / admin panel unchanged.
 *
 * Images: every media item has an optional `src`. While it is empty the
 * gradient placeholder from the approved design is shown. To use a real photo,
 * put the file in `apps/web/public/media/` and set `src: 'media/<file>'`
 * (relative to the site base) — or an absolute https:// URL.
 */

export type MediaType = 'photo' | 'video';
export type ReviewSource = 'instagram' | 'tiktok' | 'whatsapp';
export type GalleryTag = 'novia' | 'social' | 'peinado';

export interface MediaItem {
  type: MediaType;
  /** Accessible description, e.g. "Foto: novia". */
  alt: string;
  /** Optional caption chip shown over the placeholder/photo. */
  label?: string;
  /** Real image/video poster. Empty → gradient placeholder. */
  src?: string;
}

export interface HeroSlide {
  alt: string;
  label: string;
  src?: string;
}

export interface Service {
  name: string;
  description: string;
  /** Formatted price, e.g. "$120.000". */
  price: string;
  /** true → "Desde", false → "Precio". */
  priceIsFrom: boolean;
  duration: string;
  /** Small suffix next to duration, e.g. "+ prueba". */
  durationNote?: string;
  media: MediaItem[];
  /** Pre-filled WhatsApp message for the CTA. */
  whatsappText: string;
  ctaLabel: string;
  /** Optional secondary link under the CTA. */
  extra?: { label: string; whatsappText: string };
}

export interface Review {
  author: string;
  service: string;
  dateLabel: string;
  text: string;
  /** 1..5 */
  rating: number;
  source: ReviewSource;
  url?: string;
}

export interface GalleryItem {
  tag: GalleryTag;
  media: MediaItem;
  /** Spans two rows in the grid. */
  tall?: boolean;
}

export interface AvailabilityMonth {
  year: number;
  /** 1..12 */
  month: number;
  /** Day numbers with at least one booking → whole day busy (S4). */
  busy: number[];
}

export interface SiteData {
  /** false → <meta name="robots" content="noindex, nofollow"> (S7). */
  indexable: boolean;
  meta: { title: string; description: string };
  artist: {
    name: string;
    brand: string;
    tagline: string;
    /** International format without "+" (e.g. "56912345678"). Empty → wa.me without number. */
    whatsapp: string;
    instagram: string;
    tiktok: string;
  };
  colors: Record<'blush' | 'petal' | 'mauve' | 'rose' | 'wine' | 'ink' | 'white' | 'champagne' | 'body', string>;
  nav: { href: string; label: string }[];
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    lead: string;
    note: string;
    slides: HeroSlide[];
  };
  about: {
    title: string;
    text: string;
    highlights: string[];
    photo: MediaItem;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Service[];
  };
  reviews: {
    eyebrow: string;
    title: string;
    note: string;
    items: Review[];
  };
  availability: {
    eyebrow: string;
    title: string;
    intro: string;
    /** 0 = Sunday … 6 = Saturday. */
    weekdaysOff: number[];
    weekdaysOffLabel: string;
    /** Day selected on load: { year, month, day }. */
    initial: { year: number; month: number; day: number };
    months: AvailabilityMonth[];
    whatsappText: string;
    fine: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    items: GalleryItem[];
    /**
     * Totals of the full archive (more works than the ones shown here).
     * When absent, counts are computed from `items`.
     */
    totals?: Partial<Record<GalleryTag | 'all', number>>;
    moreLabel: string;
  };
  footer: {
    title: string;
    text: string;
    ctaLabel: string;
    whatsappText: string;
    copyright: string;
  };
  bookingText: string;
}

export const site: SiteData = {
  indexable: false,
  meta: {
    title: 'Fer Santander · Makeup & Hair',
    description:
      'Maquillaje y peinado profesional para novias, matrimonios, graduaciones y eventos. Reserva por WhatsApp.',
  },
  artist: {
    name: 'Fer Santander',
    brand: 'Makeup & Hair',
    tagline: 'Maquillaje y peinado profesional',
    whatsapp: '',
    instagram: 'makeupfersantander',
    tiktok: 'makeupfersantander',
  },
  colors: {
    blush: '#FEF1F8',
    petal: '#F0D1DD',
    mauve: '#C5A0AF',
    rose: '#934B64',
    wine: '#721E3C',
    ink: '#3A1424',
    white: '#FFFFFF',
    champagne: '#B8916A',
    body: '#5A2A3D',
  },
  nav: [
    { href: '#sobre-mi', label: 'Sobre mí' },
    { href: '#looks', label: 'Looks y precios' },
    { href: '#resenas', label: 'Reseñas' },
    { href: '#disponibilidad', label: 'Disponibilidad' },
    { href: '#trabajos', label: 'Trabajos' },
  ],
  bookingText: 'Hola Fer, quiero agendar una hora',
  hero: {
    eyebrow: 'Maquillaje y peinado profesional',
    titleBefore: 'Tu mejor versión para el día que ',
    titleEmphasis: 'importa',
    lead: 'Novias, matrimonios, graduaciones y eventos. Revisa los looks, mira mis trabajos y escríbeme por WhatsApp para reservar tu hora.',
    note: 'Cada reserva la confirmo personalmente por WhatsApp.',
    slides: [
      { alt: 'Foto destacada: novia', label: 'Novia · matrimonio en octubre' },
      { alt: 'Foto destacada: maquillaje y peinado', label: 'Maquillaje y peinado' },
      { alt: 'Foto destacada: maquillaje social de noche', label: 'Social · noche' },
      { alt: 'Foto destacada: peinado recogido', label: 'Peinado recogido' },
    ],
  },
  about: {
    title: 'Hola, soy Fer',
    text: 'Soy maquilladora y peinadora. Me encanta acompañar a cada clienta en sus días importantes y lograr un look con el que se sienta ella misma, que dure toda la jornada y se vea lindo en fotos.',
    highlights: ['Novias y eventos', 'Maquillaje de larga duración', 'Reserva por WhatsApp'],
    photo: { type: 'photo', alt: 'Foto de Fer' },
  },
  services: {
    eyebrow: 'Looks y precios',
    title: 'Elige tu look',
    intro:
      'Cada servicio muestra trabajos de ese tipo, en foto o video. La duración es aproximada; para grupos o atención a domicilio, consúltame.',
    items: [
      {
        name: 'Novia',
        description:
          'Prueba previa para definir el look, y el día del matrimonio maquillaje y peinado de larga duración.',
        price: '$120.000',
        priceIsFrom: true,
        duration: '3 h',
        durationNote: '+ prueba',
        media: [
          { type: 'video', alt: 'Video: novia', label: 'Video · Novia' },
          { type: 'photo', alt: 'Foto: novia' },
          { type: 'photo', alt: 'Foto: prueba de novia' },
        ],
        whatsappText: 'Hola Fer, me caso y quiero consultar por el servicio de Novia',
        ctaLabel: 'Consultar por Novia',
      },
      {
        name: 'Maquillaje y peinado',
        description:
          'Maquillaje completo con ondas, recogido o semirecogido. El favorito para matrimonios y graduaciones.',
        price: '$55.000',
        priceIsFrom: false,
        duration: '2 h',
        media: [
          { type: 'photo', alt: 'Foto: maquillaje y peinado', label: 'Maquillaje y peinado' },
          { type: 'video', alt: 'Video: peinado en ondas' },
          { type: 'photo', alt: 'Foto: semirecogido' },
        ],
        whatsappText: 'Hola Fer, quiero agendar Maquillaje y peinado',
        ctaLabel: 'Consultar por este look',
      },
      {
        name: 'Maquillaje social',
        description: 'Para eventos, fiestas y sesiones de fotos. Incluye pestañas.',
        price: '$35.000',
        priceIsFrom: false,
        duration: '1 h 15 min',
        media: [
          { type: 'photo', alt: 'Foto: maquillaje social', label: 'Social' },
          { type: 'photo', alt: 'Foto: maquillaje de graduación' },
          { type: 'video', alt: 'Video: maquillaje de noche' },
        ],
        whatsappText: 'Hola Fer, quiero agendar Maquillaje social',
        ctaLabel: 'Consultar por este look',
        extra: { label: '¿Solo peinado? $25.000', whatsappText: 'Hola Fer, quiero agendar Solo peinado' },
      },
    ],
  },
  reviews: {
    eyebrow: 'Reseñas',
    title: 'Lo que dicen mis clientas',
    note: 'Comentarios que me dejaron mis clientas en Instagram, TikTok y WhatsApp.',
    items: [
      {
        author: 'Camila R.',
        service: 'Novia',
        dateLabel: 'octubre 2026',
        text: 'El maquillaje me duró perfecto desde la ceremonia hasta el final de la fiesta. Me sentí yo misma, pero mucho mejor.',
        rating: 5,
        source: 'instagram',
      },
      {
        author: 'Valentina P.',
        service: 'Maquillaje y peinado',
        dateLabel: 'septiembre 2026',
        text: 'Súper puntual y muy cariñosa. Nos maquilló a mi mamá y a mí para el matrimonio de mi hermana.',
        rating: 5,
        source: 'whatsapp',
      },
      {
        author: 'Fernanda M.',
        service: 'Maquillaje social',
        dateLabel: 'noviembre 2026',
        text: 'Le mandé una foto de referencia y lo dejó igual. Las fotos de mi graduación quedaron preciosas.',
        rating: 5,
        source: 'tiktok',
      },
    ],
  },
  availability: {
    eyebrow: 'Disponibilidad',
    title: 'Elige un día',
    intro: 'Atiendo por día completo. Toca un día libre para pedirlo por WhatsApp.',
    weekdaysOff: [0],
    weekdaysOffLabel: 'Domingo: no atiende',
    initial: { year: 2026, month: 12, day: 9 },
    months: [{ year: 2026, month: 12, busy: [5, 7, 8, 10, 11, 12, 18, 19, 24, 26, 31] }],
    whatsappText: 'Hola Fer, quiero agendar para el {fecha}',
    fine: 'Un día libre no queda reservado hasta que lo confirme por WhatsApp.',
  },
  gallery: {
    eyebrow: 'Trabajos',
    title: 'Todos mis trabajos',
    items: [
      { tag: 'novia', tall: true, media: { type: 'photo', alt: 'novia' } },
      { tag: 'social', media: { type: 'photo', alt: 'social' } },
      { tag: 'peinado', media: { type: 'video', alt: 'peinado' } },
      { tag: 'social', media: { type: 'photo', alt: 'graduación' } },
      { tag: 'novia', media: { type: 'photo', alt: 'prueba de novia' } },
      { tag: 'peinado', tall: true, media: { type: 'photo', alt: 'ondas' } },
      { tag: 'social', media: { type: 'video', alt: 'maquillaje de noche' } },
      { tag: 'novia', media: { type: 'photo', alt: 'novia civil' } },
      { tag: 'social', media: { type: 'photo', alt: 'sesión de fotos' } },
      { tag: 'peinado', media: { type: 'photo', alt: 'trenza' } },
    ],
    totals: { all: 48, novia: 14, social: 21, peinado: 13 },
    moreLabel: 'Ver más trabajos',
  },
  footer: {
    title: '¿Tienes un evento?',
    text: 'Cuéntame la fecha, el servicio y cuántas personas son. Te respondo por WhatsApp.',
    ctaLabel: 'Escribir por WhatsApp',
    whatsappText: 'Hola Fer, tengo un evento y quiero agendar',
    copyright: '© 2026 Fer Santander · Makeup & Hair',
  },
};

export const galleryTagLabels: Record<GalleryTag, string> = {
  novia: 'Novia',
  social: 'Social',
  peinado: 'Peinado',
};
