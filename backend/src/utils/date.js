const { DateTime } = require("luxon");

// 🔒 HARD fallback (never trust env blindly)
const HOTEL_TZ = process.env.HOTEL_TZ && process.env.HOTEL_TZ.trim()
  ? process.env.HOTEL_TZ.trim()
  : "Asia/Kolkata";

exports.parseISO = (dateStr) => {
  if (!dateStr) return DateTime.invalid("Missing date");

  return DateTime.fromISO(dateStr, {
    zone: HOTEL_TZ
  }).startOf("day");
};

exports.calculateNights = (checkInISO, checkOutISO) => {

  console.log("TZ USED:", HOTEL_TZ);
  console.log("CHECK-IN RAW:", checkInISO);
  console.log("CHECK-OUT RAW:", checkOutISO);

  const start = exports.parseISO(checkInISO);
  const end = exports.parseISO(checkOutISO);

  console.log("START VALID:", start.isValid, start.invalidReason);
  console.log("END VALID:", end.isValid, end.invalidReason);

  if (!start.isValid || !end.isValid) {
    throw new Error("Invalid date format");
  }

  if (end <= start) {
    throw new Error("Checkout must be AFTER checkin");
  }

  return Math.round(end.diff(start, "days").days);
};

exports.buildNightList = (checkInISO, nights) => {
  const start = exports.parseISO(checkInISO);

  if (!start.isValid) {
    throw new Error("Invalid check-in date");
  }

  const list = [];
  for (let i = 0; i < nights; i++) {
    list.push(start.plus({ days: i }).toISODate());
  }

  return list;
};
