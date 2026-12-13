// Form submissions -> Cloudflare D1 `submissions` table (review queues).
// Binding name: DB (see wrangler.toml). Nothing auto-publishes; every
// submission lands as 'pending' (or 'auto-denied' by the free checks)
// for human review.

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

  const db = locals?.runtime?.env?.DB;
  if (!db) {
    return json({ ok: false, error: 'Submissions are not configured yet' }, 503);
  }

  const denyReason = freeChecks(type, payload);
  try {
    await db
      .prepare(
        `INSERT INTO submissions (id, type, payload, email, status, ai_reason)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        crypto.randomUUID(),
        type,
        JSON.stringify(payload),
        String(payload.email ?? ''),
        denyReason ? 'auto-denied' : 'pending',
        denyReason,
      )
      .run();
  } catch {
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
