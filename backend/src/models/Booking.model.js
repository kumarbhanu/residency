const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({

  bookingCode: {
    type: String,
    unique: true,
    index: true
  },

  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
    index: true
  },

  //------------------
  // Stay details
  //------------------
  checkInDate: {
    type: String, // YYYY-MM-DD
    required: true
  },

  checkOutDate: {
    type: String,
    required: true
  },

  nights: {
    type: Number,
    required: true
  },

  //------------------
  // Rooms booked
  //------------------
  rooms: [{
    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true
    },
    roomTypeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RoomType"
    },
    basePricePerNight: Number,
    negotiatedPricePerNight: Number
  }],

  //------------------
  // Pricing
  //------------------
  grossAmount: Number,
  discountAmount: {
    type: Number,
    default: 0
  },
  netAmount: Number,

  //------------------
  // Payments
  //------------------
  payments: [{
    amount: Number,
    mode: {
      type: String,
      enum: ["cash", "phonepe", "gpay"]
    },
    isAdvance: Boolean,
    note: String,
    paidAt: {
      type: Date,
      default: Date.now
    }
  }],

  totalPaidAmount: {
    type: Number,
    default: 0
  },

  balanceAmount: Number,

  paymentStatus: {
    type: String,
    enum: ["unpaid", "partial", "paid"],
    default: "unpaid",
    index: true
  },

  //------------------
  // Status
  //------------------
  status: {
    type: String,
    enum: ["booked", "checked_in", "checked_out", "cancelled", "no_show"],
    default: "booked",
    index: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Booking", BookingSchema);
