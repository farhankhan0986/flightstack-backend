const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema(
  {
    user_id: {
      type: String,
      required: true,
    },
    flight_id: {
      type: String,
      required: true,
    },
    airline: {
      type: String,
    },
    departure_city: {
      type: String,
    },
    arrival_city: {
      type: String,
    },
    passenger_name: {
      type: String,
      required: true,
    },
    amount_paid: {
      type: Number,
      required: true,
    },
    booking_date: {
      type: Date,
      default: Date.now,
    },
    pnr: {
      type: String,
      required: true,
      unique: true,
    },
    ticket_pdf_path: {
      type: String,
    },
  },
  { timestamps: true }
);

const Booking = mongoose.model("booking", BookingSchema);

module.exports = Booking;
