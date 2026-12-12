export const SESSION_COOKIE_NAME = 'saaa_session';
export const SESSION_SIG_COOKIE_NAME = 'saaa_session_sig';

function getSigningSecret(): string {
  return (
    process.env.JWT_ACCESS_SECRET ||
    process.env.JWT_REFRESH_SECRET ||
    'saaa_local_fallback_hmac_secret_2026'
  );
}

function normalizeRawCookie(cookieValue: string): string {
  return cookieValue.includes('%') ? decodeURIComponent(cookieValue) : cookieValue;
}

function decodeBase64Utf8(b64: string): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(b64, 'base64').toString('utf-8');
  }
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function constantTimeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function computeHmacHex(payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(getSigningSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** Generates an HMAC-SHA256 signature for the base64-encoded session cookie payload. */
export async function signSessionPayload(rawBase64Payload: string): Promise<string> {
  return computeHmacHex(rawBase64Payload);
}

export interface VerifiedSessionPayload {
  id: string;
  email?: string;
  full_name?: string;
  is_super_admin?: boolean;
  role?: string;
  companySlug?: string;
}

/** Verifies the HMAC signature on `saaa_session` using `saaa_session_sig` and returns parsed claims. */
export async function verifySessionSignature(
  sessionCookie?: string | null,
  signatureCookie?: string | null
): Promise<VerifiedSessionPayload | null> {
  if (!sessionCookie || !signatureCookie) return null;

  try {
    const raw = normalizeRawCookie(sessionCookie);
    const sig = normalizeRawCookie(signatureCookie);
    const expectedSig = await computeHmacHex(raw);
    if (!constantTimeEqualHex(expectedSig, sig)) {
      return null;
    }

    const decoded = decodeBase64Utf8(raw);
    const parsed = JSON.parse(decoded) as VerifiedSessionPayload;
    if (!parsed?.id) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** Reads and verifies session cookies from a Next.js cookie store. */
export async function getVerifiedSessionFromCookieStore(cookieStore: {
  get(name: string): { value: string } | undefined;
}): Promise<VerifiedSessionPayload | null> {
  return verifySessionSignature(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
    cookieStore.get(SESSION_SIG_COOKIE_NAME)?.value
  );
}
