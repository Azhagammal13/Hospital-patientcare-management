
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patientname: {
      type:String,
      ref: "User",
      required: true,
    },
    doctorname: {
      type:String,
      ref: "User", 
      required: true,
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },
    appointmentDate: {
      type: Date,
      required: true,
    },
    appointmentTime: {
      type: String, // e.g. "10:30 AM"
      required: true,
    },
    reason: {
      type: String,
      trim: true,
    },
    mobilenumber:{
      type:Number,
      required:true
    }
});

module.exports = mongoose.model("Appointment", appointmentSchema);
