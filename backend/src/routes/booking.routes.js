const express = require("express");
const router = express.Router();

const { createBooking } = require("../services/booking.service");
const { findOrCreateCustomer } = require("../services/customer.service");
const { createBookingSchema } = require("../validators/booking.validator");
const { success, error } = require("../utils/response");

router.post("/create", async (req, res) => {
  try {
    console.log("Parsed booking data:", req.body);
    const parsed = createBookingSchema.parse(req.body);

    const customer = await findOrCreateCustomer(parsed.customer);

    const booking = await createBooking({
      customerId: customer._id,
      checkInDate: parsed.checkInDate,
      checkOutDate: parsed.checkOutDate,
      rooms: parsed.rooms,
      pricing: parsed.pricing
    });

    return success(res, booking, "Booking created successfully");

  } catch (err) {
    console.error(err);
    return error(res, err.message || "Booking failed");
  }
});

module.exports = router;
