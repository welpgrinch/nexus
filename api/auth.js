const { createHmac, timingSafeEqual } = require('node:crypto');

const SESSION_COOKIE = 'nexus_session';
const SESSION_SECONDS = 8 * 60 * 60;

function secret() {
  const value = process.env.NEXUS_SESSION_SECRET;
  if (!value || value.length < 32) throw new Error('NEXUS_SESSION_SECRET must be at least 32 characters.');
  return value;
}

function safeEqual(left, right) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function sign(expires) {
  return createHmac('sha256', secret()).update(String(expires)).digest('hex');
}

function readCookie(req) {
  const cookies = (req.headers.cookie || '').split(';');
  const entry = cookies.map(part => part.trim()).find(part => part.startsWith(`${SESSION_COOKIE}=`));
  return entry ? entry.slice(SESSION_COOKIE.length + 1) : '';
}

function validSession(req) {
  const [expires, signature, ...rest] = readCookie(req).split('.');
  if (rest.length || !/^\d+$/.test(expires || '') || !signature) return false;
  if (Number(expires) <= Math.floor(Date.now() / 1000)) return false;
  try {
    return safeEqual(sign(expires), signature);
  } catch {
    return false;
  }
}

function cookie(value, maxAge, secure) {
  return `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? '; Secure' : ''}`;
}

module.exports = { SESSION_COOKIE, SESSION_SECONDS, cookie, safeEqual, secret, sign, validSession };
