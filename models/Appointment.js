const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  userEmail:        { type: String },
  testName:         { type: String, required: true },
  testPrice:        { type: Number, required: true },
  patientName:      { type: String, required: true },
  phone:            { type: String, required: true },
  age:              { type: String, required: true },
  gender:           { type: String, required: true },
  date:             { type: String, required: true },
  time:             { type: String, required: true },
  sampleCollection: { type: String, default: 'walkin' },
  address:          { type: String },
  total:            { type: Number, required: true },
  status:           { type: String, default: 'Booked' },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);