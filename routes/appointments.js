const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

router.post('/', async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).json({ message: 'Appointment booked!', appointment });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.get('/:email', async (req, res) => {
  try {
    const appointments = await Appointment.find({ userEmail: req.params.email }).sort({ createdAt: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;