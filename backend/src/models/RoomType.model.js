const mongoose = require("mongoose");

const RoomTypeSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true   // Standard, Deluxe
  },

  code: {
    type: String,
    required: true,
    unique: true     // STD, DLX
  },

  basePricePerNight: {
    type: Number,    // in paise
    required: true
  },

  maxGuests: {
    type: Number,
    default: 2
  },

  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

module.exports = mongoose.model("RoomType", RoomTypeSchema);
