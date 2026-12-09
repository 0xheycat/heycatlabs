import { NextResponse } from 'next/server';

const MAX_BODY_BYTES = 8192;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

const ALLOWED_SCOPES = new Set([
  'MCP Server / AI Tooling',
  'Production Hardening (ProdSeal)',
  'Visual QA & Frontend Polish',
  'Web3 / Onchain Utility',
  'Advisory / Other',
]);

const ALLOWED_BUDGETS = new Set([
  'Not specified',
  '< $2,000',
  '$2,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
]);

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

function cleanLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Request payload is too large.' }, { status: 413 });
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json({ error: 'Unable to read request body.' }, { status: 400 });
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Request payload is too large.' }, { status: 413 });
  }

  let payload: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many inquiries from this connection. Please try again in 15 minutes.' },
      { status: 429 },
    );
  }

  const name = cleanLine(payload.name, 120);
  const email = cleanLine(payload.email, 180);
  const scope = cleanLine(payload.scope, 80);
  const budget = cleanLine(payload.budget, 60) || 'Not specified';
  const message = cleanMultiline(payload.message, 3000);

  if (name.length < 2) {
    return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid work email.' }, { status: 400 });
  }
  if (!ALLOWED_SCOPES.has(scope)) {
    return NextResponse.json({ error: 'Please select a valid project scope.' }, { status: 400 });
  }
  if (!ALLOWED_BUDGETS.has(budget)) {
    return NextResponse.json({ error: 'Please select a valid budget range.' }, { status: 400 });
  }
  if (message.length < 20) {
    return NextResponse.json(
      { error: 'Please share at least 20 characters about your project or goals.' },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const contactTo = process.env.CONTACT_TO_EMAIL;
  const contactFrom = process.env.CONTACT_FROM_EMAIL || 'HeyCatLabs Inquiry <onboarding@resend.dev>';

  if (!resendApiKey || !contactTo) {
    return NextResponse.json(
      {
        error:
          'Direct form delivery is being finalized. You can also reach out via GitHub or X in the links below.',
      },
      { status: 503 },
    );
  }

  const textBody = [
    `New project inquiry from 0xheycat.web.id`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    `Scope: ${scope}`,
    `Budget: ${budget}`,
    ``,
    `Project Brief:`,
    message,
  ].join('\n');

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: contactFrom,
        to: [contactTo],
        reply_to: email,
        subject: `[Work Inquiry] ${scope} — ${name}`,
        text: textBody,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Could not deliver your inquiry right now. Please try again shortly.' },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: 'Request timed out while sending your inquiry. Please try again.' },
      { status: 504 },
    );
  }
}
