const { validSession } = require('./auth');

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  return validSession(req)
    ? res.status(200).json({ authenticated: true })
    : res.status(401).json({ authenticated: false });
};
