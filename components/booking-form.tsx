'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { siteConfig, type Locale } from '@/content/config';
import type { Dictionary } from '@/content/dictionaries';
import { offers } from '@/content/offers';
import { estimateOfferPrice, getOfferByKey } from '@/lib/pricing';
import { formatPrice } from '@/lib/utils';

type FormState = {
  offerKey: string;
  date: string;
  travelers: number;
  lodging: string;
  preferredLanguage: string;
  notes: string;
  budget: string;
  name: string;
  phone: string;
};

export function BookingForm({ dictionary, locale }: { dictionary: Dictionary; locale: Locale }) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState<FormState>({
    offerKey: offers[1].key,
    date: '',
    travelers: 2,
    lodging: 'Luxury',
    preferredLanguage: dictionary.languageLabel,
    notes: '',
    budget: '',
    name: '',
    phone: '',
  });

  const selectedOffer = getOfferByKey(form.offerKey);
  const estimate = useMemo(() => estimateOfferPrice(form.offerKey, form.travelers), [form.offerKey, form.travelers]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setDone(false);

    const payload = {
      ...form,
      locale,
      estimate,
      offerTitle: dictionary.offers[selectedOffer.key].title,
    };

    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const message = [
        `Hello Erg Chebbi Luxury,`,
        `I want to book: ${dictionary.offers[selectedOffer.key].title}`,
        `Date: ${form.date || 'Flexible'}`,
        `Travelers: ${form.travelers}`,
        `Stay style: ${form.lodging}`,
        `Preferred language: ${form.preferredLanguage}`,
        `Estimate: ${formatPrice(estimate, locale)}`,
        form.name ? `Name: ${form.name}` : '',
        form.phone ? `Phone: ${form.phone}` : '',
        form.budget ? `Budget: ${form.budget}` : '',
        form.notes ? `Notes: ${form.notes}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
      setDone(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/6 p-5 shadow-2xl shadow-black/30 backdrop-blur md:grid-cols-2 md:p-7">
      <div className="md:col-span-2 flex items-start justify-between gap-4 rounded-3xl border border-amber-300/25 bg-neutral-950/50 p-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-amber-200/70">{dictionary.booking.estimate}</p>
          <p className="mt-2 text-3xl font-semibold text-white">{formatPrice(estimate, locale)}</p>
          <p className="mt-2 text-sm text-white/65">
            {dictionary.booking.packageLabel}: {dictionary.offers[selectedOffer.key].title}
          </p>
        </div>
        <div className="max-w-[16rem] text-xs text-white/55">{selectedOffer.pricing === 'perVehicle' ? dictionary.booking.perVehicleHint : `${dictionary.pricing.from} ${formatPrice(selectedOffer.price, locale)} ${selectedOffer.pricing === 'perPerson' ? dictionary.pricing.perPerson : dictionary.pricing.perVehicle}`}</div>
      </div>

      <label className="grid gap-2 text-sm text-white/70">
        {dictionary.booking.offer}
        <select
          value={form.offerKey}
          onChange={(event) => setForm((current) => ({ ...current, offerKey: event.target.value }))}
          className="h-12 rounded-2xl border border-white/10 bg-neutral-950/70 px-4 text-white outline-none transition focus:border-amber-300"
        >
          {offers.map((offer) => (
            <option key={offer.key} value={offer.key}>
              {dictionary.offers[offer.key].title}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm text-white/70">
        {dictionary.booking.date}
        <input
          type="date"
          value={form.date}
          onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
          className="h-12 rounded-2xl border border-white/10 bg-neutral-950/70 px-4 text-white outline-none transition focus:border-amber-300"
        />
      </label>

      <label className="grid gap-2 text-sm text-white/70">
        {dictionary.booking.travelers}
        <input
          type="number"
          min={1}
          max={20}
          value={form.travelers}
          onChange={(event) => setForm((current) => ({ ...current, travelers: Number(event.target.value) || 1 }))}
          className="h-12 rounded-2xl border border-white/10 bg-neutral-950/70 px-4 text-white outline-none transition focus:border-amber-300"
        />
      </label>

      <label className="grid gap-2 text-sm text-white/70">
        {dictionary.booking.lodging}
        <select
          value={form.lodging}
          onChange={(event) => setForm((current) => ({ ...current, lodging: event.target.value }))}
          className="h-12 rounded-2xl border border-white/10 bg-neutral-950/70 px-4 text-white outline-none transition focus:border-amber-300"
        >
          <option>Luxury</option>
          <option>Premium</option>
          <option>Flexible</option>
        </select>
      </label>

      <label className="grid gap-2 text-sm text-white/70">
        {dictionary.booking.language}
        <select
          value={form.preferredLanguage}
          onChange={(event) => setForm((current) => ({ ...current, preferredLanguage: event.target.value }))}
          className="h-12 rounded-2xl border border-white/10 bg-neutral-950/70 px-4 text-white outline-none transition focus:border-amber-300"
        >
          <option>English</option>
          <option>Español</option>
          <option>Français</option>
          <option>العربية</option>
        </select>
      </label>

      <label className="grid gap-2 text-sm text-white/70">
        Name
        <input
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          placeholder="Your full name"
          className="h-12 rounded-2xl border border-white/10 bg-neutral-950/70 px-4 text-white placeholder:text-white/25 outline-none transition focus:border-amber-300"
        />
      </label>

      <label className="grid gap-2 text-sm text-white/70">
        Phone / WhatsApp
        <input
          value={form.phone}
          onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
          placeholder="+34 / +33 / +44 ..."
          className="h-12 rounded-2xl border border-white/10 bg-neutral-950/70 px-4 text-white placeholder:text-white/25 outline-none transition focus:border-amber-300"
        />
      </label>

      <label className="grid gap-2 text-sm text-white/70">
        {dictionary.booking.budget}
        <input
          value={form.budget}
          onChange={(event) => setForm((current) => ({ ...current, budget: event.target.value }))}
          placeholder="€500 / custom request"
          className="h-12 rounded-2xl border border-white/10 bg-neutral-950/70 px-4 text-white placeholder:text-white/25 outline-none transition focus:border-amber-300"
        />
      </label>

      <label className="grid gap-2 text-sm text-white/70 md:col-span-2">
        {dictionary.booking.notes}
        <textarea
          rows={5}
          value={form.notes}
          onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
          placeholder="Private dinner, honeymoon setup, kids, airport transfer, special timing..."
          className="rounded-2xl border border-white/10 bg-neutral-950/70 px-4 py-3 text-white placeholder:text-white/25 outline-none transition focus:border-amber-300"
        />
      </label>

      <div className="md:col-span-2 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-amber-300 px-6 text-sm font-semibold text-neutral-950 transition hover:bg-amber-200 disabled:opacity-50"
        >
          {submitting ? '...' : dictionary.booking.submit}
        </button>
        {done ? <p className="text-sm text-emerald-300">{dictionary.booking.success}</p> : null}
      </div>
    </form>
  );
}
