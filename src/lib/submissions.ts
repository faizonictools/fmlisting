import { createClient } from '@supabase/supabase-js';

type Env = Record<string, string | undefined>;

function getEnv(locals: any): Env {
  const runtimeEnv = locals?.runtime?.env ?? {};
  return {
    SUPABASE_URL: runtimeEnv.SUPABASE_URL ?? import.meta.env.SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY:
      runtimeEnv.SUPABASE_SERVICE_ROLE_KEY ?? import.meta.env.SUPABASE_SERVICE_ROLE_KEY,
  };
}

export type SubmissionType = 'listing' | 'post' | 'claim' | 'contact' | 'review';

const BANNED_WORDS = ['casino', 'viagra', 'crypto giveaway', 'free money', 'work from home scam'];

function freeChecks(type: SubmissionType, payload: Record<string, unknown>): string | null {
  const text = JSON.stringify(payload).toLowerCase();
  for (const word of BANNED_WORDS) {
    if (text.includes(word)) return `Banned topic: ${word}`;
  }
  if (type === 'post') {
    const content = String(payload.content ?? payload.summary ?? '');
    const links = (content.match(/https?:\/\//g) || []).length;
    if (links > 2) return 'Too many outbound links (max 2)';
    if (content.trim().length < 200) return 'Article too short';
  }
  return null;
}

export async function handleSubmission(
  type: SubmissionType,
  request: Request,
  locals: any,
  requiredFields: string[],
): Promise<Response> {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid request' }, 400);
  }

  for (const field of requiredFields) {
    if (!String(payload[field] ?? '').trim()) {
      return json({ ok: false, error: `Missing field: ${field}` }, 400);
    }
  }

  const env = getEnv(locals);
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return json({ ok: false, error: 'Submissions are not configured yet' }, 503);
  }

  const denyReason = freeChecks(type, payload);
  const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
  const { error } = await supabase.from('submissions').insert({
    type,
    payload,
    email: String(payload.email ?? ''),
    status: denyReason ? 'auto-denied' : 'pending',
    ai_reason: denyReason,
  });

  if (error) {
    return json({ ok: false, error: 'Could not save submission' }, 500);
  }
  return json({ ok: true });
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
