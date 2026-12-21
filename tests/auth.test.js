const test = require('node:test');
const assert = require('node:assert/strict');
const login = require('../api/login');
const session = require('../api/session');
const logout = require('../api/logout');
const { sign } = require('../api/auth');

process.env.NEXUS_ADMIN_PASSWORD = 'admin';
process.env.NEXUS_SESSION_SECRET = 'test-secret-with-more-than-thirty-two-characters';

function response() {
  return {
    headers: {},
    statusCode: 200,
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; }
  };
}

test('rejects invalid credentials without setting a session cookie', () => {
  const res = response();
  login({ method: 'POST', headers: {}, body: { username: 'yosef', password: 'wrong' } }, res);
  assert.equal(res.statusCode, 401);
  assert.equal(res.headers['Set-Cookie'], undefined);
});

test('rejects expired sessions', () => {
  const expires = Math.floor(Date.now() / 1000) - 1;
  const res = response();
  session({ method: 'GET', headers: { cookie: `nexus_session=${expires}.${sign(expires)}` } }, res);
  assert.equal(res.statusCode, 401);
});

test('accepts the configured credentials and validates the signed session', () => {
  const loginResponse = response();
  login({ method: 'POST', headers: { 'x-forwarded-proto': 'https' }, body: { username: 'Yosef', password: 'admin' } }, loginResponse);
  assert.equal(loginResponse.statusCode, 200);
  assert.match(loginResponse.headers['Set-Cookie'], /HttpOnly/);
  assert.match(loginResponse.headers['Set-Cookie'], /Secure/);
  assert.equal(loginResponse.body.ok, true);

  const cookie = loginResponse.headers['Set-Cookie'].split(';')[0];
  const sessionResponse = response();
  session({ method: 'GET', headers: { cookie } }, sessionResponse);
  assert.equal(sessionResponse.statusCode, 200);
  assert.equal(sessionResponse.body.authenticated, true);
});

test('logout expires the session cookie', () => {
  const res = response();
  logout({ method: 'POST', headers: {} }, res);
  assert.equal(res.statusCode, 200);
  assert.match(res.headers['Set-Cookie'], /Max-Age=0/);
});
