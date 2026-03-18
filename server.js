const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ─── MIDDLEWARE ───────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── TEST ROUTE ───────────────────────────────────────
app.get('/', (req, res) => {
  res.send('✅ Krishna Medical Store Backend is Running!');
});

// ─── ROUTES ───────────────────────────────────────────
const authRoutes         = require('./routes/auth');
const orderRoutes        = require('./routes/orders');
const reviewRoutes       = require('./routes/reviews');
const appointmentRoutes  = require('./routes/appointments');

app.use('/api/auth',         authRoutes);
app.use('/api/orders',       orderRoutes);
app.use('/api/reviews',      reviewRoutes);
app.use('/api/appointments', appointmentRoutes);

// ─── CONNECT TO MONGODB & START SERVER ────────────────
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB Atlas!');
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB connection failed:', error.message);
  });