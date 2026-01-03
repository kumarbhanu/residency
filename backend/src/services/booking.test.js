const mongoose = require("mongoose");
require("dotenv").config();

const { createBooking } = require("./booking.service");



mongoose.connect(process.env.MONGO_URI)
.then(async () => {

  const booking = await createBooking({
    customerId: "6959273fbff22a0752eefe99",
    checkInDate: "2025-04-10",   // ✅ ISO FORMAT
    checkOutDate: "2025-04-12",  // ✅ ISO FORMAT
    rooms: [
      {
        roomId: "69592740bff22a0752eefe9f",
        basePricePerNight: 200000,
        negotiatedPricePerNight: 180000
      }
    ],
    pricing: {
      grossAmount: 360000,
      netAmount: 360000
    }
  });

  console.log("✅ Booking created:", booking._id);
  process.exit();

})
.catch(console.error);


 
