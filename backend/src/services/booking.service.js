const mongoose = require("mongoose");
const Booking = require("../models/Booking.model");
const RoomNight = require("../models/RoomNight.model");
const { calculateNights, buildNightList } = require("../utils/date");

exports.createBooking = async (payload) => {

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const {
      customerId,
      rooms,
      checkInDate,
      checkOutDate,
      pricing
    } = payload;

    // 1️⃣ Calculate nights
    const nights = calculateNights(checkInDate, checkOutDate);

    // 2️⃣ Create booking
    const booking = await Booking.create([{
      bookingCode: `BK-${Date.now()}`,
      customerId,
      checkInDate,
      checkOutDate,
      nights,
      rooms,
      grossAmount: pricing.grossAmount,
      discountAmount: pricing.discountAmount || 0,
      netAmount: pricing.netAmount,
      balanceAmount: pricing.netAmount,
      paymentStatus: "unpaid"
    }], { session });

    const bookingId = booking[0]._id;

    // 3️⃣ Lock RoomNights
    for (const room of rooms) {
      const nightsArray = buildNightList(checkInDate, nights);

      for (const date of nightsArray) {
        await RoomNight.create([{
          roomId: room.roomId,
          date,
          bookingId
        }], { session });
      }
    }

    await session.commitTransaction();
    session.endSession();

    return booking[0];

  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
