const mongoose = require("mongoose");

const FlightSchema = new mongoose.Schema(
  {
    flight_id: {
      type: String,
      required: true,
      unique: true,
    },
    airline: {
      type: String,
      required: true,
    },
    departure_city: {
      type: String,
      required: true,
    },
    arrival_city: {
      type: String,
      required: true,
    },
    departure_time: {
      type: String, 
      required: true,
    },

    arrival_time: {
      type: String, 
      required: true,
    },
    base_price: {
      type: Number,
      required: true,
    },
    current_price: {
      type: Number,
      required: true,
    },
    surge_expires_at: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const Flight = mongoose.model("flight", FlightSchema);

module.exports = Flight;
