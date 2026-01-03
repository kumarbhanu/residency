const mongoose = require("mongoose");

const RoomNightSchema = new mongoose.Schema({

  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
    required: true
  },

  date: {
    type: String, // YYYY-MM-DD
    required: true
  },

  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Booking",
    required: true
  },

  status: {
    type: String,
    enum: ["reserved", "occupied", "overdue"],
    default: "reserved"
  }

}, { timestamps: true });

/**
 * 🚨 CRITICAL INDEX
 * Prevents double booking at DB level
 */
RoomNightSchema.index(
  { roomId: 1, date: 1 },
  { unique: true }
);

module.exports = mongoose.model("RoomNight", RoomNightSchema);
