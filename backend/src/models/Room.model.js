const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema({

  roomNumber: {
    type: String,
    required: true,
    unique: true
  },

  roomTypeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "RoomType",
    required: true
  },

  floor: Number,

  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Room", RoomSchema);
