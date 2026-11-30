// Dev A - feature/login
// Catatan: ini login DEMO di sisi browser. Aplikasi asli wajib memeriksa password di server.
const DEMO_USER = { username: 'mahasiswa', password: 'demo123' };

function showApp(username) {
  $('login-view').hidden = true;
  $('app-view').hidden = false;
  $('user-name').textContent = 'Halo, ' + username;
  renderBookings();
  renderNotifications();
}

$('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = $('username').value.trim();
  if (username !== DEMO_USER.username || $('password').value !== DEMO_USER.password) {
    $('login-error').textContent = 'Username atau password salah. Gunakan akun demo di bawah.';
    return;
  }
  store.set('session', username);
  $('login-error').textContent = '';
  e.target.reset();
  showApp(username);
});

$('logout-button').addEventListener('click', () => {
  store.set('session', null);
  $('app-view').hidden = true;
  $('notif-panel').hidden = true;
  $('login-view').hidden = false;
});

const session = store.get('session', null);
if (session) showApp(session);