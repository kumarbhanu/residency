const express = require("express");
const router = express.Router();

const { checkAvailability } = require("../services/availability.service");
const { success, error } = require("../utils/response");

router.post("/check", async (req, res) => {
  try {
    const { roomIds, checkInDate, checkOutDate } = req.body;

    const available = await checkAvailability(
      roomIds,
      checkInDate,
      checkOutDate
    );

    return success(res, { available });

  } catch (err) {
    return error(res, err.message);
  }
});

module.exports = router;
