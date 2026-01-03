const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({

  fullName: {
    type: String,
    required: true,
    trim: true
  },

  phone: {
    type: String,
    required: true,
    unique: true,
    index: true
  },

  aadhaarNumber: {
    type: String,
    unique: true,
    sparse: true,
    index: true
  },

  panNumber: {
    type: String,
    unique: true,
    sparse: true,
    index: true
  },

  address: {
    line1: String,
    city: String,
    state: String,
    pincode: String
  },

  lastStayAt: Date

}, { timestamps: true });

module.exports = mongoose.model("Customer", CustomerSchema);
