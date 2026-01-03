const RoomNight = require("../models/RoomNight.model");

/**
 * Check if given rooms are available
 */
exports.checkAvailability = async (roomIds, checkInISO, checkOutISO) => {
  const conflicts = await RoomNight.find({
    roomId: { $in: roomIds },
    date: { $gte: checkInISO, $lt: checkOutISO },
  });

  return conflicts.length === 0;
};
