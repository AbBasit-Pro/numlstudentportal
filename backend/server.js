const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const Student = require('./Models/Students');
const Course = require('./Models/Courses');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas Connection
let dbStatus = 'disconnected';

const isConfiguredUri = (uri) =>
  Boolean(uri) &&
  !uri.includes('<username>') &&
  !uri.includes('<password>') &&
  !uri.includes('<db_password>') &&
  !uri.includes('<cluster>');

async function connectDB() {
  if (!isConfiguredUri(MONGO_URI)) {
    dbStatus = 'not_configured';
    console.log('[DB] MONGO_URI is not configured yet. Copy .env.example to .env and add your MongoDB Atlas URI.');
    return;
  }

  try {
    dbStatus = 'connecting';
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 8000,
    });
    dbStatus = 'connected';
    console.log('[DB] Connected to MongoDB Atlas successfully:', mongoose.connection.host);
  } catch (error) {
    dbStatus = 'error';
    console.error('[DB] MongoDB Atlas connection failed:', error.message);
  }
}

// Helper for Mongoose errors
function handleMongooseError(res, error) {
  if (error.code === 11000) {
    const field = Object.keys(error.keyValue || {})[0] || 'field';
    return res.status(409).json({
      success: false,
      message: `Duplicate value for unique ${field}: "${error.keyValue[field]}"`,
    });
  }
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', '),
    });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid ID format: ${error.value}`,
    });
  }
  return res.status(500).json({
    success: false,
    message: error.message || 'Internal Server Error',
  });
}

// Guard middleware when MongoDB isn't connected
function requireDB(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      dbStatus,
      message:
        'Database is not connected. Add your MongoDB Atlas connection string to backend/.env and restart the server.',
    });
  }
  next();
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    service: 'NUML Student Portal API',
    dbStatus,
    connected: mongoose.connection.readyState === 1,
    models: ['Student', 'Course'],
    timestamp: new Date().toISOString(),
  });
});

// ========================
// STUDENT ROUTES
// ========================
app.get('/api/students', requireDB, async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ success: true, count: students.length, data: students });
  } catch (error) {
    handleMongooseError(res, error);
  }
});

app.get('/api/students/:id', requireDB, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.json({ success: true, data: student });
  } catch (error) {
    handleMongooseError(res, error);
  }
});

app.post('/api/students', requireDB, async (req, res) => {
  try {
    const { name, email, department, registrationNo, date } = req.body;
    const student = await Student.create({
      name,
      email,
      department,
      registrationNo: registrationNo || undefined,
      date: date || undefined,
    });
    res.status(201).json({ success: true, data: student });
  } catch (error) {
    handleMongooseError(res, error);
  }
});

app.put('/api/students/:id', requireDB, async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.json({ success: true, data: student });
  } catch (error) {
    handleMongooseError(res, error);
  }
});

app.delete('/api/students/:id', requireDB, async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    handleMongooseError(res, error);
  }
});

// ========================
// COURSE ROUTES
// ========================
app.get('/api/courses', requireDB, async (req, res) => {
  try {
    const courses = await Course.find().sort({ courseCode: 1 });
    res.json({ success: true, count: courses.length, data: courses });
  } catch (error) {
    handleMongooseError(res, error);
  }
});

app.get('/api/courses/:id', requireDB, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.json({ success: true, data: course });
  } catch (error) {
    handleMongooseError(res, error);
  }
});

app.post('/api/courses', requireDB, async (req, res) => {
  try {
    const { courseName, courseCode, creditHours } = req.body;
    const course = await Course.create({
      courseName,
      courseCode,
      creditHours: Number(creditHours),
    });
    res.status(201).json({ success: true, data: course });
  } catch (error) {
    handleMongooseError(res, error);
  }
});

app.put('/api/courses/:id', requireDB, async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.json({ success: true, data: course });
  } catch (error) {
    handleMongooseError(res, error);
  }
});

app.delete('/api/courses/:id', requireDB, async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.json({ success: true, message: 'Course deleted successfully' });
  } catch (error) {
    handleMongooseError(res, error);
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`[SERVER] Express API running on http://localhost:${PORT}`);
  connectDB();
});
