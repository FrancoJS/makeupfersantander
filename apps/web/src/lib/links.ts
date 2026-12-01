import { site } from '../data/site';

/** WhatsApp deep link. Uses the artist number when set, otherwise wa.me/?text=… */
export function waLink(text: string, phone: string = site.artist.whatsapp): string {
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/** Resolves a media `src` against the site base (absolute URLs pass through). */
export function mediaUrl(src: string): string {
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) return src;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${src.replace(/^\//, '')}`;
}

export const instagramUrl = (handle = site.artist.instagram) => `https://instagram.com/${handle}`;
export const tiktokUrl = (handle = site.artist.tiktok) => `https://www.tiktok.com/@${handle}`;
