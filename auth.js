const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const loginSubmit = document.getElementById('loginSubmit');

async function checkSession() {
  try {
    const response = await fetch('/api/session', { credentials: 'same-origin' });
    if (response.ok) document.documentElement.classList.remove('auth-pending');
  } catch {
    loginError.textContent = 'Could not verify your session. Check your connection and try again.';
  }
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  loginError.textContent = '';
  loginSubmit.disabled = true;
  loginSubmit.textContent = 'Signing in…';
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        username: loginForm.elements.username.value.trim(),
        password: loginForm.elements.password.value
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Sign in failed.');
    document.documentElement.classList.remove('auth-pending');
    loginForm.reset();
  } catch (error) {
    loginError.textContent = error.message === 'Failed to fetch'
      ? 'Login service is unavailable. Check your deployment configuration and try again.'
      : error.message;
  } finally {
    loginSubmit.disabled = false;
    loginSubmit.innerHTML = 'Sign in <span>→</span>';
  }
});

document.getElementById('logoutBtn').addEventListener('click', async () => {
  try {
    const response = await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' });
    if (!response.ok) throw new Error('Sign out failed. Please try again.');
    document.documentElement.classList.add('auth-pending');
  } catch (error) {
    toast(error.message);
  }
});

checkSession();
