const mongoose = require("mongoose");

const bloodrequestSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: true
    },
    bloodGroup: {
      type: String,
      required: true,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },

    units: {
      type: Number,
      required: true,
      min: 1
    },

    requestType: {
      type: String,
      required:true
    },
    requestedBy: {
      type: String,
      required: true

    },
    mobilenumber:{
      type:Number,
      required:true

    }
    
  } 
);
const Bloodrequest = mongoose.model("bloodrequest",bloodrequestSchema)
module.exports = Bloodrequest;
