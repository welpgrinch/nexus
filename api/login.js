const { cookie, safeEqual, secret, sign, SESSION_SECONDS } = require('./auth');

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { username, password } = req.body || {};
  const expectedPassword = process.env.NEXUS_ADMIN_PASSWORD;
  try {
    secret();
  } catch {
    return res.status(503).json({ error: 'Login is not configured on this deployment.' });
  }
  if (!expectedPassword) return res.status(503).json({ error: 'Login is not configured on this deployment.' });
  if (typeof username !== 'string' || typeof password !== 'string' ||
      username.toLowerCase() !== 'yosef' || !safeEqual(password, expectedPassword)) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const signature = sign(expires);
  const secure = req.headers['x-forwarded-proto'] === 'https';
  res.setHeader('Set-Cookie', cookie(`${expires}.${signature}`, SESSION_SECONDS, secure));
  return res.status(200).json({ ok: true });
};
