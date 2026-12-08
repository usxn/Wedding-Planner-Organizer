const db = require('./connection');

async function getBootstrapData() {
  const [vendors] = await db.query('SELECT * FROM wedplan_vendors ORDER BY vendor_id ASC');
  const [bookings] = await db.query('SELECT * FROM wedplan_bookings ORDER BY booking_id ASC');
  const [tasks] = await db.query('SELECT * FROM wedplan_tasks ORDER BY task_id ASC');
  const [budgets] = await db.query('SELECT * FROM wedplan_budgets ORDER BY budget_id ASC');
  const [payments] = await db.query('SELECT * FROM wedplan_payments ORDER BY payment_id DESC');
  const [guests] = await db.query('SELECT * FROM wedplan_guests ORDER BY guest_id ASC');
  const [incidents] = await db.query('SELECT * FROM wedplan_incidents ORDER BY incident_id DESC');

  return { vendors, bookings, tasks, budgets, payments, guests, incidents };
}

async function loginUser({ email, password }) {
  const [rows] = await db.query(
    'SELECT user_id, name, email, role, verified FROM wedplan_users WHERE email = ? AND password = ? LIMIT 1',
    [email, password]
  );
  return rows[0] || null;
}

async function registerUser({ name, email, password, role }) {
  const [res] = await db.query(
    'INSERT INTO wedplan_users (name, email, password, role, verified) VALUES (?, ?, ?, ?, ?)',
    [name, email, password || '123456', role, 1]
  );
  return { user_id: res.insertId, name, email, role, verified: 1 };
}

async function createBooking({ vendor_name, service_type, event_date, price }) {
  const [res] = await db.query(
    'INSERT INTO wedplan_bookings (vendor_name, service_type, event_date, price, status) VALUES (?, ?, ?, ?, ?)',
    [vendor_name, service_type, event_date, price, 'Confirmed']
  );
  return { booking_id: res.insertId, vendor_name, service_type, event_date, price, status: 'Confirmed' };
}

async function completeTask(taskId) {
  await db.query('UPDATE wedplan_tasks SET status = ? WHERE task_id = ?', ['Completed', taskId]);
}

async function recordPayment({ category, method, amount }) {
  const txn_id = '#TXN-' + Math.floor(10000 + Math.random() * 90000);
  await db.query('UPDATE wedplan_budgets SET paid = paid + ? WHERE category = ?', [amount, category]);
  await db.query(
    'INSERT INTO wedplan_payments (txn_id, category, method, amount, status) VALUES (?, ?, ?, ?, ?)',
    [txn_id, category, method, amount, 'Verified']
  );
  return { txn_id, category, method, amount, status: 'Verified' };
}

async function addGuest({ name, side }) {
  const [res] = await db.query(
    'INSERT INTO wedplan_guests (name, side, invite_status, rsvp_status) VALUES (?, ?, ?, ?)',
    [name, side, 'Not Sent', 'Pending']
  );
  return { guest_id: res.insertId, name, side, invite_status: 'Not Sent', rsvp_status: 'Pending' };
}

async function sendAllInvites() {
  await db.query('UPDATE wedplan_guests SET invite_status = ?', ['Sent']);
}

async function updateGuestRsvp(guestId, rsvp_status) {
  await db.query('UPDATE wedplan_guests SET rsvp_status = ? WHERE guest_id = ?', [rsvp_status, guestId]);
}

async function createIncident({ issue, action_taken }) {
  const [res] = await db.query(
    'INSERT INTO wedplan_incidents (issue, action_taken, status) VALUES (?, ?, ?)',
    [issue, action_taken, 'Active Plan']
  );
  return { incident_id: res.insertId, issue, action_taken, status: 'Active Plan' };
}

async function submitFeedback({ vendor_name, rating }) {
  await db.query(
    'UPDATE wedplan_vendors SET rating = ROUND((rating + ?) / 2, 1) WHERE name = ?',
    [rating, vendor_name]
  );
}

async function approveVendor(vendorId) {
  await db.query('UPDATE wedplan_vendors SET status = ? WHERE vendor_id = ?', ['Approved', vendorId]);
}

module.exports = {
  getBootstrapData,
  loginUser,
  registerUser,
  createBooking,
  completeTask,
  recordPayment,
  addGuest,
  sendAllInvites,
  updateGuestRsvp,
  createIncident,
  submitFeedback,
  approveVendor
};