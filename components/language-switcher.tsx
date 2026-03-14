'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, type Locale } from '@/content/config';
import { getDictionary } from '@/content/dictionaries';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const current = getDictionary(locale);

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur">
      {locales.map((item) => {
        const targetPath = pathname?.replace(`/${locale}`, `/${item}`) || `/${item}`;
        return (
          <Link
            key={item}
            href={targetPath}
            className={cn(
              'rounded-full px-3 py-1.5 text-xs font-medium transition',
              item === locale ? 'bg-amber-300 text-neutral-950' : 'text-white/75 hover:bg-white/10 hover:text-white',
            )}
          >
            {getDictionary(item).languageLabel}
          </Link>
        );
      })}
      <span className="sr-only">{current.languageLabel}</span>
    </div>
  );
}
