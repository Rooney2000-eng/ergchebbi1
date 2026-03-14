import type { MetadataRoute } from 'next';
import { locales } from '@/content/config';

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `https://ergchebbiluxury.com/${locale}`,
    lastModified: new Date(),
  }));
}
