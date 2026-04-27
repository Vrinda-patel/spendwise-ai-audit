const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

dotenv.config();

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey123';

// ----------------------------------------------------
// AUTHENTICATION MIDDLEWARE
// ----------------------------------------------------
const authenticate = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied: No token provided' });
  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

// ----------------------------------------------------
// AUTH ROUTES
// ----------------------------------------------------

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, username, password, role } = req.body;
    
    const existingUser = await prisma.user.findUnique({ where: { username } });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.user.create({
      data: {
        name,
        username,
        password: hashedPassword,
        role: role === 'Doctor' ? 'Doctor' : 'Patient', // default logic
      },
    });
    
    res.status(201).json({ message: 'User registered successfully', userId: user.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) {
      return res.status(400).json({ error: 'Invalid username or password' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid username or password' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, name: user.name }, 
      JWT_SECRET, 
      { expiresIn: '1d' }
    );
    
    res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// ----------------------------------------------------
// USER ROUTES
// ----------------------------------------------------

// Get All Doctors
app.get('/api/users/doctors', authenticate, async (req, res) => {
  try {
    const doctors = await prisma.user.findMany({
      where: { role: 'Doctor' },
      select: { id: true, name: true, username: true } // Exclude passwords
    });
    res.json(doctors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch doctors' });
  }
});

// Get All Patients
app.get('/api/users/patients', authenticate, async (req, res) => {
  try {
    const patients = await prisma.user.findMany({
      where: { role: 'Patient' },
      select: { id: true, name: true, username: true }
    });
    res.json(patients);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch patients' });
  }
});

// ----------------------------------------------------
// APPOINTMENT ROUTES
// ----------------------------------------------------

// Book Appointment (Patient booking Doctor)
app.post('/api/appointments/book', authenticate, async (req, res) => {
  try {
    const { doctorId, date } = req.body;
    
    if (req.user.role !== 'Patient') {
      return res.status(403).json({ error: 'Only patients can book appointments directly via this route' });
    }

    const appointment = await prisma.appointment.create({
      data: {
        patientId: req.user.id,
        doctorId: parseInt(doctorId, 10),
        date: new Date(date)
      }
    });

    res.status(201).json({ message: 'Appointment booked successfully', appointment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to book appointment' });
  }
});

// Cancel Appointment
app.put('/api/appointments/cancel/:id', authenticate, async (req, res) => {
  try {
    const appointmentId = parseInt(req.params.id, 10);

    const appointment = await prisma.appointment.findUnique({
      where: { id: appointmentId }
    });

    if (!appointment) return res.status(404).json({ error: 'Appointment not found' });

    // Ensure only the patient or doctor in this appointment can cancel it
    if (appointment.patientId !== req.user.id && appointment.doctorId !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized to cancel this appointment' });
    }

    const updated = await prisma.appointment.update({
      where: { id: appointmentId },
      data: { status: 'Cancelled' }
    });

    res.json({ message: 'Appointment cancelled', appointment: updated });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to cancel appointment' });
  }
});

// Get Appointments (Context-aware: Returns patient's own bookings, or doctor's own schedule)
app.get('/api/appointments', authenticate, async (req, res) => {
  try {
    let appointments;
    if (req.user.role === 'Doctor') {
      appointments = await prisma.appointment.findMany({
        where: { doctorId: req.user.id },
        include: {
          patient: { select: { name: true, username: true } }
        },
        orderBy: { date: 'asc' }
      });
    } else {
      appointments = await prisma.appointment.findMany({
        where: { patientId: req.user.id },
        include: {
          doctor: { select: { name: true, username: true } }
        },
        orderBy: { date: 'asc' }
      });
    }
    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
});

// ----------------------------------------------------
// SERVER BOOTSTRAP
// ----------------------------------------------------
app.get('/api/health', (req, res) => res.json({ status: 'OK' }));

// Export the app for Vercel Serverless
module.exports = app;

// Only listen locally if not deployed on Vercel
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}
