const Customer = require("../models/Customer.model");

exports.findOrCreateCustomer = async (customerPayload) => {

  const { phone, aadhaarNumber, panNumber } = customerPayload;

  const existing = await Customer.findOne({
    $or: [
      { phone },
      aadhaarNumber ? { aadhaarNumber } : null,
      panNumber ? { panNumber } : null
    ].filter(Boolean)
  });

  if (existing) return existing;

  return await Customer.create(customerPayload);
};
