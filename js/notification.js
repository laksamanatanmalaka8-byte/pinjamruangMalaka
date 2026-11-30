// Dev D - feature/notification
const getNotifications = () => store.get('notifications', []);

function renderNotifications() {
  const items = getNotifications();
  const unread = items.filter((n) => !n.read).length;
  $('notif-count').textContent = unread;
  $('notif-count').hidden = unread === 0;

  const rows = (items.length ? items : [{ message: 'Belum ada notifikasi.' }]).map((n) => {
    const li = document.createElement('li');
    li.textContent = n.message;
    if (n.time) {
      const time = document.createElement('small');
      time.textContent = n.time;
      li.append(time);
    }
    return li;
  });
  $('notif-list').replaceChildren(...rows);
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  $('toast-area').append(toast);
  setTimeout(() => toast.remove(), 3500);
}

function notify(message) {
  const entry = { message, time: new Date().toLocaleString('id-ID'), read: false };
  store.set('notifications', [entry, ...getNotifications()].slice(0, 20));
  renderNotifications();
  showToast(message);
}

$('notif-button').addEventListener('click', () => {
  const panel = $('notif-panel');
  panel.hidden = !panel.hidden;
  if (!panel.hidden) {
    store.set('notifications', getNotifications().map((n) => ({ ...n, read: true })));
    renderNotifications();
  }
});

$('notif-clear').addEventListener('click', () => {
  store.set('notifications', []);
  renderNotifications();
});