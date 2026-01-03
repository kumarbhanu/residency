const mongoose = require("mongoose");
require("dotenv").config();

const Customer = require("../models/Customer.model");
const RoomType = require("../models/RoomType.model");
const Room = require("../models/Room.model");

mongoose.connect(process.env.MONGO_URI)
.then(async () => {

//   await mongoose.connection.db.dropDatabase(); // ⚠️ DEV ONLY

  const customer = await Customer.create({
    fullName: "Test Customer",
    phone: "9999999999",
    address: { city: "Bangalore" }
  });

  const roomType = await RoomType.create({
    name: "Deluxe",
    code: "DLX",
    basePricePerNight: 200000
  });

  const room = await Room.create({
    roomNumber: "101",
    roomTypeId: roomType._id,
    floor: 1
  });

  console.log("✅ Seed completed");
  console.log("Customer ID:", customer._id);
  console.log("Room ID:", room._id);

  process.exit();

})
.catch(console.error);
