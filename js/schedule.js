// Dev C - feature/schedule-validation
const OPEN_TIME = '07:00';
const CLOSE_TIME = '21:00';

function validateSchedule({ room, date, start, end }, bookings, now = new Date()) {
  const fail = (message) => ({ valid: false, message });
  if (!room || !date || !start || !end) return fail('Lengkapi ruangan, tanggal, dan jam.');
  if (end <= start) return fail('Jam selesai harus setelah jam mulai.');
  if (start < OPEN_TIME || end > CLOSE_TIME) return fail(Jam peminjaman ${OPEN_TIME} - ${CLOSE_TIME}.);
  if (new Date(${date}T${start}) < now) return fail('Waktu yang dipilih sudah lewat.');

  // Bentrok jika: mulaiBaru < selesaiLama DAN selesaiBaru > mulaiLama
  const clash = bookings.find((b) => b.room === room && b.date === date && start < b.end && end > b.start);
  if (clash) return fail(Bentrok dengan jadwal ${clash.start} - ${clash.end}.);

  return { valid: true, message: 'Jadwal tersedia ✓' };
}

function updateScheduleStatus() {
  const data = readForm();
  const status = $('schedule-status');
  const button = $('booking-form').querySelector('[type="submit"]');
  if (!data.room || !data.date || !data.start || !data.end) {
    status.textContent = '';
    status.className = 'status';
    button.disabled = false;
    return;
  }
  const result = validateSchedule(data, getBookings());
  status.textContent = result.message;
  status.className = 'status ' + (result.valid ? 'ok' : 'bad');
  button.disabled = !result.valid;
}

['room', 'date', 'start', 'end'].forEach((id) => $(id).addEventListener('input', updateScheduleStatus));