/**
 * All of Fer's content lives here (S3). Components only render this object.
 *
 * Keep the exported `site` a plain, JSON-serializable object (no functions, no
 * Dates, no class instances) so it can later be served by an API / admin panel
 * unchanged. Small helpers below only *build* plain data at module load.
 *
 * Images: every media item has an optional `src`. While it is empty the
 * gradient placeholder from the approved design is shown. To use a real photo
 * or video, put the file in `apps/web/public/media/` and set
 * `src: 'media/<file>'` (relative to the site base) — or an absolute https://
 * URL. Videos can also take a `poster` image.
 */

export type MediaType = 'photo' | 'video';
export type ReviewSource = 'instagram' | 'tiktok' | 'whatsapp';
export type GalleryTag = 'novia' | 'social' | 'peinado';

export interface MediaItem {
  type: MediaType;
  /**
   * Accessible description. For tiles that open the viewer it is the subject
   * ("Novia", "Prueba de novia"); the component prefixes the action.
   */
  alt: string;
  /** Caption shown in the photo viewer, e.g. "Novia · Prueba de novia". */
  caption?: string;
  /** Optional chip shown over the placeholder/photo. */
  label?: string;
  /** Real image or video. Empty → gradient placeholder. */
  src?: string;
  /** Poster image for videos. */
  poster?: string;
}

export interface HeroSlide {
  alt: string;
  label: string;
  src?: string;
}

export interface Service {
  /** Stable id, used in viewer deep links: #ver=looks-<id>-<n>. */
  id: string;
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
  /** Optional secondary link next to the CTA. */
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
  /** Short title, e.g. "Prueba de novia". Caption = "<Tag> · <title>". */
  title: string;
  type: MediaType;
  src?: string;
  poster?: string;
}

export interface SiteData {
  /** false → <meta name="robots" content="noindex, nofollow"> (S7). */
  indexable: boolean;
  meta: { title: string; description: string };
  artist: {
    name: string;
    brand: string;
    /** International format without "+" (e.g. "56912345678"). Empty → wa.me without number. */
    whatsapp: string;
    instagram: string;
    tiktok: string;
  };
  /** Where Fer works. Used in the hero, about, availability and footer. */
  location: { areas: string; region: string; country: string };
  colors: Record<'blush' | 'petal' | 'mauve' | 'rose' | 'wine' | 'ink' | 'white' | 'champagne' | 'body', string>;
  nav: { href: string; label: string }[];
  hero: {
    eyebrow: string;
    /** Serif part of the heading. */
    title: string;
    /** Word in the script accent font, right after `title`. */
    titleAccent: string;
    lead: string;
    note: string;
    primaryCta: string;
    secondaryCta: string;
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
    /** `{areas}` is replaced by `location.areas` in bold. */
    intro: string;
    /**
     * Months shown after the current one. The calendar computes the months in
     * the visitor's browser from today's date: current month … current + monthsAhead.
     */
    monthsAhead: number;
    /** 0 = Sunday … 6 = Saturday. */
    weekdaysOff: number[];
    weekdaysOffLabel: string;
    /**
     * Busy days per month, keyed "YYYY-MM". A day with at least one booking is
     * busy for the whole day (S4). A month without an entry shows every
     * working day as free.
     */
    busy: Record<string, number[]>;
    /** `{fecha}` → e.g. "sábado 9 de enero". */
    whatsappText: string;
    ctaLabel: string;
    fine: string;
    /** Link under the calendar for dates beyond the horizon. */
    later: { text: string; linkLabel: string; whatsappText: string };
  };
  gallery: {
    eyebrow: string;
    title: string;
    /** Works per "Ver más" page. */
    pageSize: number;
    items: GalleryItem[];
    moreLabel: string;
    doneLabel: string;
    /** Shown when there are no items yet. */
    empty: { title: string; textBefore: string; linkLabel: string; textAfter: string };
  };
  footer: {
    title: string;
    text: string;
    ctaLabel: string;
    whatsappText: string;
    placeTitle: string;
    copyright: string;
  };
  bookingText: string;
}

const location = {
  areas: 'Rancagua, Machalí y alrededores',
  region: "Región de O'Higgins (VI Región)",
  country: 'Chile',
};

const heroLead = `Maquillaje y peinado para novias, matrimonios y graduaciones en ${location.areas}. Mira mis trabajos, revisa los precios y pregúntame por tu fecha en WhatsApp.`;

export const galleryTagLabels: Record<GalleryTag, string> = {
  novia: 'Novia',
  social: 'Social',
  peinado: 'Peinado',
};

/**
 * Placeholder works, same list as the design (08): 14 novia, 21 social,
 * 13 peinado, interleaved, every 6th item (from the 3rd) a video.
 * Replace with real items ({ tag, title, type, src }) when Fer sends them.
 */
function placeholderGallery(counts: Partial<Record<GalleryTag, number>>): GalleryItem[] {
  const titles: Record<GalleryTag, string[]> = {
    novia: ['Maquillaje y peinado', 'Prueba de novia', 'Matrimonio civil', 'Novia de día', 'Novia de noche', 'Recogido de novia', 'Detalle de ojos'],
    social: ['Maquillaje social', 'Graduación', 'Sesión de fotos', 'Maquillaje de noche', 'Invitada a matrimonio', 'Glam suave', 'Maquillaje de día'],
    peinado: ['Ondas', 'Trenza', 'Semirecogido', 'Recogido', 'Ondas al agua', 'Moño bajo'],
  };
  const order: GalleryTag[] = ['novia', 'social', 'peinado', 'social', 'novia', 'peinado', 'social', 'novia', 'social', 'peinado'];
  const left = { ...counts };
  const used: Record<GalleryTag, number> = { novia: 0, social: 0, peinado: 0 };
  const out: GalleryItem[] = [];
  while (order.some((t) => (left[t] ?? 0) > 0)) {
    for (const t of order) {
      if (!((left[t] ?? 0) > 0)) continue;
      left[t] = (left[t] ?? 0) - 1;
      const title = titles[t][used[t]++ % titles[t].length];
      out.push({ tag: t, title, type: out.length % 6 === 2 ? 'video' : 'photo' });
    }
  }
  return out;
}

export const site: SiteData = {
  indexable: false,
  meta: {
    title: 'Fer Santander · Maquilladora en Rancagua y Machalí, Chile',
    description: heroLead,
  },
  artist: {
    name: 'Fer Santander',
    brand: 'Makeup & Hair',
    whatsapp: '',
    instagram: 'makeupfersantander',
    tiktok: 'makeupfersantander',
  },
  location,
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
    eyebrow: `${location.areas} · ${location.country}`,
    title: 'Un look que se siente',
    titleAccent: 'tuyo',
    lead: heroLead,
    note: 'Cada reserva la confirmo personalmente por WhatsApp.',
    primaryCta: 'Ver días disponibles',
    secondaryCta: 'Looks y precios',
    slides: [
      { alt: 'Foto destacada: novia', label: 'Novia · matrimonio en octubre' },
      { alt: 'Foto destacada: maquillaje y peinado', label: 'Maquillaje y peinado' },
      { alt: 'Foto destacada: maquillaje social de noche', label: 'Social · noche' },
      { alt: 'Foto destacada: peinado recogido', label: 'Peinado recogido' },
    ],
  },
  about: {
    title: 'Hola, soy Fernanda',
    text: 'Soy maquilladora y peinadora profesional. Me encanta acompañar a cada clienta en sus días importantes y lograr un look con el que se sienta ella misma, que dure todo el evento y se vea lindo en fotos. Mi especialidad es el soft glam.',
    highlights: ['Novias y eventos', 'Maquillaje de larga duración', `Atiendo en ${location.areas}`],
    photo: { type: 'photo', alt: 'Foto de Fer' },
  },
  services: {
    eyebrow: 'Looks y precios',
    title: 'Elige tu look',
    intro:
      'Cada servicio muestra trabajos de ese tipo, en foto o video. La duración es aproximada; para grupos o atención a domicilio, consúltame.',
    items: [
      {
        id: 'novia',
        name: 'Novia',
        description:
          'Prueba previa para definir el look, y el día del matrimonio maquillaje y peinado de larga duración.',
        price: '$120.000',
        priceIsFrom: true,
        duration: '3 h',
        durationNote: '+ prueba',
        media: [
          { type: 'video', alt: 'Novia', caption: 'Novia · Video del día del matrimonio', label: 'Video · Novia' },
          { type: 'photo', alt: 'Novia', caption: 'Novia · Maquillaje y peinado' },
          { type: 'photo', alt: 'Prueba de novia', caption: 'Novia · Prueba de novia' },
        ],
        whatsappText: 'Hola Fer, me caso y quiero consultar por el servicio de Novia',
        ctaLabel: 'Consultar por Novia',
      },
      {
        id: 'maquillaje-y-peinado',
        name: 'Maquillaje y peinado',
        description:
          'Maquillaje completo con ondas, recogido o semirecogido. El favorito para matrimonios y graduaciones.',
        price: '$55.000',
        priceIsFrom: false,
        duration: '2 h',
        media: [
          { type: 'photo', alt: 'Maquillaje y peinado', caption: 'Maquillaje y peinado · Look completo', label: 'Maquillaje y peinado' },
          { type: 'video', alt: 'Peinado en ondas', caption: 'Maquillaje y peinado · Peinado en ondas' },
          { type: 'photo', alt: 'Semirecogido', caption: 'Maquillaje y peinado · Semirecogido' },
        ],
        whatsappText: 'Hola Fer, quiero agendar Maquillaje y peinado',
        ctaLabel: 'Consultar por este look',
      },
      {
        id: 'social',
        name: 'Maquillaje social',
        description: 'Para eventos, fiestas y sesiones de fotos. Incluye pestañas.',
        price: '$35.000',
        priceIsFrom: false,
        duration: '1 h 15 min',
        media: [
          { type: 'photo', alt: 'Maquillaje social', caption: 'Maquillaje social · Social', label: 'Social' },
          { type: 'photo', alt: 'Maquillaje de graduación', caption: 'Maquillaje social · Graduación' },
          { type: 'video', alt: 'Maquillaje de noche', caption: 'Maquillaje social · Maquillaje de noche' },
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
    // Example reviews (placeholder) until Fer sends the real ones. Shown as a carousel.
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
      {
        author: 'Daniela S.',
        service: 'Novia',
        dateLabel: 'agosto 2026',
        text: 'En la prueba tuvo toda la paciencia del mundo y el día del matrimonio quedé tal como lo soñé. Ni las lágrimas arruinaron el maquillaje.',
        rating: 5,
        source: 'whatsapp',
      },
      {
        author: 'Antonia V.',
        service: 'Maquillaje social',
        dateLabel: 'julio 2026',
        text: 'Llegó súper temprano y en un rato estaba lista para mi sesión de fotos. Natural, luminoso y justo lo que le pedí.',
        rating: 5,
        source: 'tiktok',
      },
      {
        author: 'Josefa L.',
        service: 'Peinado',
        dateLabel: 'junio 2026',
        text: 'El peinado aguantó toda la noche bailando. Me encantó que me aconsejara qué me quedaba mejor.',
        rating: 5,
        source: 'instagram',
      },
    ],
  },
  availability: {
    eyebrow: 'Disponibilidad',
    title: 'Elige un día',
    intro: 'Atiendo por día completo en {areas}. Toca un día libre para pedirlo por WhatsApp.',
    monthsAhead: 2,
    weekdaysOff: [0],
    weekdaysOffLabel: 'Domingo: no atiende',
    // Example data (placeholder) until Fer keeps her real bookings here.
    busy: {
      '2026-12': [5, 7, 8, 10, 11, 12, 18, 19, 24, 26, 31],
      '2027-01': [2, 8, 9, 15, 16, 22, 23, 30],
      '2027-02': [6, 12, 13, 20, 27],
    },
    whatsappText: 'Hola Fer, quiero agendar para el {fecha}',
    ctaLabel: 'Pedir este día por WhatsApp',
    fine: `Un día libre no queda reservado hasta que lo confirme por WhatsApp. Atiendo solo en ${location.areas}.`,
    later: {
      text: '¿Tu fecha es más adelante? ',
      linkLabel: 'Escríbeme por WhatsApp y lo vemos.',
      whatsappText: 'Hola Fer, quiero consultar por una fecha más adelante',
    },
  },
  gallery: {
    eyebrow: 'Trabajos',
    title: 'Todos mis trabajos',
    pageSize: 10,
    items: placeholderGallery({ novia: 14, social: 21, peinado: 13 }),
    moreLabel: 'Ver más trabajos',
    doneLabel: 'Viste todos los trabajos',
    empty: {
      title: 'Pronto vas a ver mis trabajos aquí.',
      textBefore: 'Mientras, mira mi ',
      linkLabel: 'Instagram',
      textAfter: '.',
    },
  },
  footer: {
    title: '¿Tienes un evento?',
    text: 'Cuéntame la fecha, el servicio y cuántas personas son. Te respondo por WhatsApp.',
    ctaLabel: 'Escribir por WhatsApp',
    whatsappText: 'Hola Fer, tengo un evento y quiero agendar',
    placeTitle: 'Dónde atiendo',
    copyright: '© 2026 Fer Santander · Makeup & Hair',
  },
};
