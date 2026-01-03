require("dotenv").config();
const express = require("express");
// Load models
require("./models/Customer.model");
require("./models/RoomType.model");
require("./models/Room.model");
require("./models/Booking.model");
require("./models/RoomNight.model");
const bookingRoutes = require("./routes/booking.routes");
const availabilityRoutes = require("./routes/availability.routes");

const app = express();
app.use(express.json());
app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

app.use("/api/bookings", bookingRoutes);
app.use("/api/availability", availabilityRoutes);

module.exports = app;
