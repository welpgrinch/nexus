const { cookie } = require('./auth');

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const secure = req.headers['x-forwarded-proto'] === 'https';
  res.setHeader('Set-Cookie', cookie('', 0, secure));
  return res.status(200).json({ ok: true });
};
