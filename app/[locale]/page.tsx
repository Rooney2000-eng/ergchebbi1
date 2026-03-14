import { notFound } from 'next/navigation';
import { SiteShell } from '@/components/site-shell';
import { getDictionary, isLocale } from '@/content/dictionaries';
import { locales, type Locale } from '@/content/config';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale as Locale);
  return <SiteShell locale={locale as Locale} dictionary={dictionary} />;
}
