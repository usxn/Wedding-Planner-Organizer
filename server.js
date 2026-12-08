const express = require('express');
const cors = require('cors');
const path = require('path');
const crud = require('./crud');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'Public')));

app.get('/api/health', async (req, res) => {
  try {
    await crud.getBootstrapData();
    res.json({ ok: true, mode: 'FreeDB MySQL Synced' });
  } catch (err) {
    res.status(503).json({ ok: false, mode: 'Local Cache Mode', error: err.message });
  }
});

app.get('/api/bootstrap', async (req, res) => {
  try {
    const data = await crud.getBootstrapData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Subsystem 1.0: Sign In & Registration
app.post('/api/login', async (req, res) => {
  try {
    const user = await crud.loginUser(req.body);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const user = await crud.registerUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Email already registered.' });
    }
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/vendors/:id/approve', async (req, res) => {
  try {
    await crud.approveVendor(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Subsystem 2.0: Vendor Booking
app.post('/api/bookings', async (req, res) => {
  try {
    const booking = await crud.createBooking(req.body);
    res.status(201).json(booking);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Double-Booking Conflict: Vendor already booked on this date.' });
    }
    res.status(500).json({ error: err.message });
  }
});

// Subsystem 3.0: Task Completion
app.patch('/api/tasks/:id/complete', async (req, res) => {
  try {
    await crud.completeTask(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Subsystem 4.0: Payment & Budget
app.post('/api/payments', async (req, res) => {
  try {
    const receipt = await crud.recordPayment(req.body);
    res.status(201).json(receipt);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Subsystem 7.0: Guests & RSVP
app.post('/api/guests', async (req, res) => {
  try {
    const guest = await crud.addGuest(req.body);
    res.status(201).json(guest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/guests/send-invites', async (req, res) => {
  try {
    await crud.sendAllInvites();
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/guests/:id/rsvp', async (req, res) => {
  try {
    await crud.updateGuestRsvp(req.params.id, req.body.rsvp_status);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Subsystems 5.0 & 6.0: Contingency & Feedback
app.post('/api/incidents', async (req, res) => {
  try {
    const incident = await crud.createIncident(req.body);
    res.status(201).json(incident);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/feedback', async (req, res) => {
  try {
    await crud.submitFeedback(req.body);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`WedPlan BD server running on http://localhost:${PORT}`));