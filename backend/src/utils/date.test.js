const { calculateNights, getNightArray } = require("./date");
console.log(calculateNights("2025-12-01", "2025-12-05")); // Expected output: 4
console.log(getNightArray("2025-12-01", 4)); // Expected output: [ '2024-07-01', '2024-07-02', '2024-07-03', '2024-07-04' ]
