import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  const body = await request.json();
  const supabase = getSupabaseAdmin();

  if (supabase) {
    await supabase.from('visitor_sessions').upsert(
      {
        session_id: body.sessionId,
        locale: body.locale || 'en',
        landing_page: body.landingPage || null,
        referrer: body.referrer || null,
        user_agent: body.userAgent || null,
        started_at: new Date().toISOString(),
      },
      { onConflict: 'session_id' },
    );
  }

  return NextResponse.json({ ok: true, persisted: Boolean(supabase) });
}
