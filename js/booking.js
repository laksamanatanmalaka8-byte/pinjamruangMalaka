// Dev B - feature/booking
const getBookings = () => store.get('bookings', []);

function readForm() {
  return {
    room: $('room').value,
    date: $('date').value,
    start: $('start').value,
    end: $('end').value,
    purpose: $('purpose').value.trim()
  };
}

const formatDate = (d) =>
  new Date(d + 'T00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

// Memakai textContent agar input pengguna tidak dijalankan sebagai HTML
function makeElement(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  return el;
}

function renderBookings() {
  const list = $('booking-list');
  list.replaceChildren();
  const bookings = getBookings().sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  if (!bookings.length) {
    list.append(makeElement('p', 'Belum ada jadwal. Ajukan peminjaman pertama lewat form.', 'empty'));
    return;
  }
  bookings.forEach((b) => {
    const item = makeElement('article', '', 'item');
    const info = document.createElement('div');
    info.append(
      makeElement('b', b.room),
      makeElement('p', `${formatDate(b.date)}, ${b.start} - ${b.end}`),
      makeElement('p', b.purpose)
    );
    const cancel = makeElement('button', 'Batalkan', 'link');
    cancel.type = 'button';
    cancel.addEventListener('click', () => {
      if (!confirm(`Batalkan peminjaman ${b.room}?`)) return;
      store.set('bookings', getBookings().filter((x) => x.id !== b.id));
      renderBookings();
      updateScheduleStatus();
      notify(`Peminjaman ${b.room} dibatalkan.`);
    });
    item.append(info, cancel);
    list.append(item);
  });
}

$('booking-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = readForm();
  if (!data.purpose) {
    notify('Keperluan wajib diisi.');
    return;
  }
  const result = validateSchedule(data, getBookings());
  if (!result.valid) {
    updateScheduleStatus();
    return;
  }
  store.set('bookings', [...getBookings(), { id: Date.now(), ...data }]);
  e.target.reset();
  updateScheduleStatus();
  renderBookings();
  notify(`Peminjaman ${data.room} berhasil (${data.start} - ${data.end}).`);
});