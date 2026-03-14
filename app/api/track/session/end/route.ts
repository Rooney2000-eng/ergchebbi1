import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  const body = await request.json();
  const supabase = getSupabaseAdmin();

  if (supabase) {
    await supabase
      .from('visitor_sessions')
      .update({ ended_at: body.endedAt || new Date().toISOString() })
      .eq('session_id', body.sessionId);
  }

  return NextResponse.json({ ok: true, persisted: Boolean(supabase) });
}
