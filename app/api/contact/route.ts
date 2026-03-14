import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  const body = await request.json();
  const supabase = getSupabaseAdmin();

  if (supabase) {
    await supabase.from('contact_messages').insert({
      full_name: body.name || null,
      email: body.email || null,
      phone: body.phone || null,
      message: body.message || null,
      locale: body.locale || 'en',
      source: 'website',
    });
  }

  return NextResponse.json({ ok: true, persisted: Boolean(supabase) });
}
