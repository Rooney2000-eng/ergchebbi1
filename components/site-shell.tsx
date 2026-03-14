'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { AnimatedSection } from '@/components/animated-section';
import { AnalyticsTracker } from '@/components/analytics-tracker';
import { BookingForm } from '@/components/booking-form';
import { LanguageSwitcher } from '@/components/language-switcher';
import { siteConfig, type Locale } from '@/content/config';
import type { Dictionary } from '@/content/dictionaries';
import { offers } from '@/content/offers';
import { formatPrice } from '@/lib/utils';

const galleryKeys = ['hero', 'camel', 'camp', 'quad', 'sunset', 'dunes'] as const;

function SocialPill({ label, href, short }: { label: string; href: string; short: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-3 rounded-full border border-white/12 bg-neutral-950/80 px-3 py-2 text-sm text-white/75 backdrop-blur transition hover:border-amber-300/50 hover:text-white"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-xs font-semibold text-amber-200">
        {short}
      </span>
      <span>{label}</span>
    </a>
  );
}

export function SiteShell({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  return (
    <div dir={dictionary.dir} className="relative overflow-x-clip bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.12),_transparent_30%),linear-gradient(180deg,_#080808_0%,_#0b0a08_50%,_#120f0a_100%)] text-white">
      <AnalyticsTracker locale={locale} />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.18),_transparent_50%)]" />
      <div className="pointer-events-none absolute left-0 top-[22rem] h-80 w-80 rounded-full bg-amber-300/10 blur-[160px]" />
      <div className="pointer-events-none absolute right-0 top-[48rem] h-96 w-96 rounded-full bg-orange-500/8 blur-[180px]" />

      <header className="sticky top-0 z-50 border-b border-white/8 bg-neutral-950/55 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
          <Link href={`/${locale}`} className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-300 text-lg font-black text-neutral-950 shadow-lg shadow-amber-300/30">
              EL
            </span>
            <div>
              <p className="font-semibold tracking-[0.28em] text-amber-200 uppercase">Erg Chebbi Luxury</p>
              <p className="text-xs text-white/45">{siteConfig.domain}</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-white/70 lg:flex">
            <a href="#offers" className="transition hover:text-white">{dictionary.nav.offers}</a>
            <a href="#gallery" className="transition hover:text-white">{dictionary.nav.gallery}</a>
            <a href="#payments" className="transition hover:text-white">{dictionary.nav.payments}</a>
            <a href="#booking" className="transition hover:text-white">{dictionary.nav.booking}</a>
            <a href="#contact" className="transition hover:text-white">{dictionary.nav.contact}</a>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} />
            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:bg-amber-200 md:inline-flex"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="relative isolate min-h-[92vh]">
          <img src={siteConfig.images.hero} alt="Merzouga dunes" className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(8,8,8,0.38),_rgba(8,8,8,0.8)_50%,_rgba(8,8,8,1))]" />
          <div className="relative mx-auto grid min-h-[92vh] max-w-7xl items-end gap-10 px-4 pb-16 pt-12 md:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
              <p className="mb-5 inline-flex rounded-full border border-amber-300/30 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.3em] text-amber-200/80 backdrop-blur">
                {dictionary.hero.eyebrow}
              </p>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {dictionary.hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
                {dictionary.hero.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#booking" className="inline-flex items-center justify-center rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-amber-200">
                  {dictionary.hero.primary}
                </a>
                <a href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-black/35 px-6 py-3 text-sm font-semibold text-white transition hover:border-amber-300/50 hover:bg-white/8">
                  {dictionary.hero.secondary}
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/65">
                {dictionary.hero.trust.map((item) => (
                  <span key={item} className="rounded-full border border-white/12 bg-white/7 px-4 py-2 backdrop-blur">{item}</span>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.85, delay: 0.1 }} className="grid gap-4">
              <div className="rounded-[2rem] border border-white/12 bg-black/38 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
                <img src={siteConfig.images.camel} alt="Camel ride" className="h-56 w-full rounded-[1.5rem] object-cover" />
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-amber-200/80">Signature</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{dictionary.offers.luxuryCamp.title}</p>
                    <p className="mt-2 text-sm leading-7 text-white/65">{dictionary.offers.luxuryCamp.blurb}</p>
                  </div>
                  <div className="rounded-2xl border border-white/12 bg-white/7 px-4 py-3 text-right">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45">{dictionary.pricing.from}</p>
                    <p className="mt-1 text-xl font-semibold text-white">{formatPrice(95, locale)}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {dictionary.stats.map((stat) => (
                  <div key={stat.label} className="rounded-[1.6rem] border border-white/10 bg-white/6 p-4 backdrop-blur">
                    <p className="text-2xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-2 text-sm text-white/60">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <AnimatedSection className="pt-16 md:pt-24">
            <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur md:grid-cols-[0.95fr_1.05fr] md:p-8">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-amber-200/70">{dictionary.why.title}</p>
                <p className="mt-5 max-w-lg text-3xl font-semibold leading-tight text-white">{dictionary.sectionTitles.experienceLead}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {dictionary.why.items.map((item) => (
                  <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-neutral-950/50 p-5">
                    <p className="text-lg font-semibold text-white">{item.title}</p>
                    <p className="mt-3 text-sm leading-7 text-white/60">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="pt-20" id="offers">
            <SectionHeading title={dictionary.sectionTitles.offers} lead={dictionary.sectionTitles.offersLead} />
            <div className="mt-10 grid gap-6 lg:grid-cols-3 xl:grid-cols-5">
              {offers.map((offer) => {
                const offerText = dictionary.offers[offer.key];
                const imageUrl = siteConfig.images[offer.image as keyof typeof siteConfig.images];
                return (
                  <motion.article
                    key={offer.key}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.25 }}
                    className={`group overflow-hidden rounded-[2rem] border ${offer.highlighted ? 'border-amber-300/50 bg-amber-300/8' : 'border-white/10 bg-white/5'} shadow-xl shadow-black/20 backdrop-blur`}
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img src={imageUrl} alt={offerText.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,_transparent,_rgba(8,8,8,0.9))]" />
                      <div className="absolute left-4 top-4 rounded-full border border-white/12 bg-black/45 px-3 py-1 text-xs uppercase tracking-[0.22em] text-amber-200/80">
                        {offer.duration}
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-xl font-semibold text-white">{offerText.title}</h3>
                        <div className="text-right">
                          <p className="text-xs uppercase tracking-[0.22em] text-white/35">{dictionary.pricing.from}</p>
                          <p className="text-lg font-semibold text-amber-200">{formatPrice(offer.price, locale)}</p>
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-white/60">{offerText.blurb}</p>
                      <ul className="mt-5 space-y-2 text-sm text-white/72">
                        {offer.included.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1 h-2 w-2 rounded-full bg-amber-300" />
                            <span>{dictionary.includeLabels[item]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </AnimatedSection>

          <AnimatedSection className="pt-20">
            <SectionHeading title={dictionary.sectionTitles.experience} lead={dictionary.sectionTitles.experienceLead} />
            <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur md:p-8">
                <img src={siteConfig.images.atv} alt="ATV in Merzouga" className="h-72 w-full rounded-[1.6rem] object-cover" />
                <p className="mt-6 text-sm leading-7 text-white/65">
                  {dictionary.sectionTitles.experienceLead}
                </p>
              </div>
              <div className="grid gap-4">
                {dictionary.steps.map((step, index) => (
                  <div key={step.title} className="rounded-[1.8rem] border border-white/10 bg-neutral-950/60 p-6">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-300 text-sm font-bold text-neutral-950">
                        0{index + 1}
                      </span>
                      <div>
                        <p className="text-xl font-semibold text-white">{step.title}</p>
                        <p className="mt-3 text-sm leading-7 text-white/60">{step.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="pt-20" id="gallery">
            <SectionHeading title={dictionary.sectionTitles.gallery} lead={dictionary.sectionTitles.galleryLead} />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {galleryKeys.map((key, index) => (
                <motion.figure key={key} whileHover={{ scale: 1.015 }} className={`overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                  <img
                    src={siteConfig.images[key]}
                    alt={key}
                    className={`w-full object-cover ${index === 0 ? 'h-[34rem]' : 'h-[16rem]'}`}
                  />
                </motion.figure>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection className="pt-20" id="payments">
            <SectionHeading title={dictionary.sectionTitles.payments} lead={dictionary.sectionTitles.paymentsLead} />
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {dictionary.payments.methods.map((method) => {
                const href = siteConfig.payments[method.key as keyof typeof siteConfig.payments];
                return (
                  <div key={method.key} className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-lg font-semibold text-white">{method.title}</p>
                      <span className="rounded-full border border-amber-300/35 bg-amber-300/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-amber-200/80">Ready</span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-white/60">{method.text}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:bg-amber-200">
                        {method.button}
                      </a>
                    ) : (
                      <span className="mt-6 inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-white/45">
                        {dictionary.payments.missingLink}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </AnimatedSection>

          <AnimatedSection className="pt-20" id="booking">
            <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
              <div>
                <SectionHeading title={dictionary.sectionTitles.booking} lead={dictionary.sectionTitles.bookingLead} />
                <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <img src={siteConfig.images.campNomad} alt="Nomad camp in Merzouga" className="h-72 w-full rounded-[1.6rem] object-cover" />
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <InfoCard label={dictionary.contact.whatsapp} value={siteConfig.whatsappDisplay} />
                    <InfoCard label={dictionary.contact.email} value={siteConfig.email} />
                    <InfoCard label={dictionary.contact.socials} value="Instagram / Facebook / TikTok / WhatsApp" />
                    <InfoCard label={dictionary.contact.hours} value={dictionary.contact.availability} />
                  </div>
                </div>
              </div>
              <BookingForm dictionary={dictionary} locale={locale} />
            </div>
          </AnimatedSection>

          <AnimatedSection className="pb-20 pt-20" id="contact">
            <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur md:p-8 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <SectionHeading title={dictionary.sectionTitles.contact} lead={dictionary.sectionTitles.contactLead} align="left" compact />
                <div className="mt-8 flex flex-wrap gap-3">
                  <SocialPill label="WhatsApp" href={siteConfig.social.whatsapp} short="WA" />
                  <SocialPill label="Instagram" href={siteConfig.social.instagram} short="IG" />
                  <SocialPill label="Facebook" href={siteConfig.social.facebook} short="FB" />
                  <SocialPill label="TikTok" href={siteConfig.social.tiktok} short="TT" />
                </div>
              </div>
              <div className="rounded-[1.7rem] border border-amber-300/20 bg-neutral-950/55 p-6">
                <p className="text-sm uppercase tracking-[0.32em] text-amber-200/75">{siteConfig.domain}</p>
                <p className="mt-4 text-2xl font-semibold text-white">{dictionary.footer.tagline}</p>
                <div className="mt-6 space-y-3 text-sm text-white/65">
                  <p>{siteConfig.whatsappDisplay}</p>
                  <p>{siteConfig.email}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </main>

      <footer className="border-t border-white/8 bg-black/35">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between md:px-6">
          <p>{siteConfig.brand} — {dictionary.footer.rights}</p>
          <p>{siteConfig.domain}</p>
        </div>
      </footer>

      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 md:bottom-6 md:right-6">
        <a href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-amber-300/20 transition hover:bg-amber-200">
          WhatsApp
        </a>
        <a href="#booking" className="inline-flex items-center justify-center rounded-full border border-white/12 bg-neutral-950/78 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-amber-300/40">
          {dictionary.hero.primary}
        </a>
      </div>
    </div>
  );
}

function SectionHeading({ title, lead, align = 'center', compact = false }: { title: string; lead: string; align?: 'center' | 'left'; compact?: boolean }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <p className="text-sm uppercase tracking-[0.32em] text-amber-200/75">{title}</p>
      <p className={`${compact ? 'mt-3 text-base' : 'mt-4 text-lg'} leading-8 text-white/65`}>{lead}</p>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.3rem] border border-white/10 bg-neutral-950/60 p-4">
      <p className="text-xs uppercase tracking-[0.24em] text-white/40">{label}</p>
      <p className="mt-3 text-sm leading-7 text-white/72">{value}</p>
    </div>
  );
}
