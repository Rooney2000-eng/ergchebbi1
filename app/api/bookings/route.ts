import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  const body = await request.json();
  const supabase = getSupabaseAdmin();

  if (supabase) {
    await supabase.from('booking_requests').insert({
      offer_key: body.offerKey,
      offer_title: body.offerTitle,
      arrival_date: body.date || null,
      travelers: body.travelers || 1,
      lodging_style: body.lodging || null,
      preferred_language: body.preferredLanguage || null,
      notes: body.notes || null,
      budget: body.budget || null,
      full_name: body.name || null,
      phone: body.phone || null,
      estimate_eur: body.estimate || null,
      locale: body.locale || 'en',
      source: 'website',
    });
  }

  return NextResponse.json({ ok: true, persisted: Boolean(supabase) });
}
