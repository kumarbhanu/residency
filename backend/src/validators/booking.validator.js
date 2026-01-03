const { z } = require("zod");

exports.createBookingSchema = z.object({
  customer: z.object({
    fullName: z.string().min(2),
    phone: z.string().min(10),
    aadhaarNumber: z.string().optional(),
    panNumber: z.string().optional(),
    address: z
      .object({
        city: z.string().optional(),
      })
      .optional(),
  }),

  checkInDate: z.string(), // YYYY-MM-DD
  checkOutDate: z.string(),

  rooms: z
    .array(
      z.object({
        roomId: z.string(),
        basePricePerNight: z.number(),
        negotiatedPricePerNight: z.number(),
      })
    )
    .min(1),

  pricing: z.object({
    grossAmount: z.number(),
    netAmount: z.number(),
    discountAmount: z.number().optional(),
  }),
});
