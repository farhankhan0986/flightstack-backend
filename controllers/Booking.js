const Flight = require("../models/Flight");
const Booking = require("../models/Booking");
const User = require("../models/User");
const BookingAttempt = require("../models/BookingAttempt");
const createTicketPDF = require("../utils/pdf");
const generatePNR = require("../utils/pnr");
const path = require("path");

const createBooking = async (req, res) => {
  try {
    const { flight_id, passenger_name, user_id } = req.body;
    if (!flight_id || !passenger_name || !user_id) {
      return res
        .status(400)
        .json({ error: "flight_id, passenger_name and user_id are required" });
    }

    const flight = await Flight.findOne({ flight_id });
    if (!flight) {
      return res.status(400).json({ error: "Flight not found" });
    }

    await BookingAttempt.create({ flight_id });

    if (flight.surge_expires_at && flight.surge_expires_at <= new Date()) {
      flight.current_price = flight.base_price;
      flight.surge_expires_at = null;
      await flight.save();
    }

    const fiveminago = new Date(Date.now() - 5 * 60 * 1000);
    const attempts = await BookingAttempt.countDocuments({
      flight_id,
      createdAt: { $gte: fiveminago },
    });

    if (
      attempts >= 3 &&
      (!flight.surge_expires_at || flight.surge_expires_at <= new Date())
    ) {
      flight.current_price = Math.round(flight.base_price * 1.1);
      flight.surge_expires_at = new Date(Date.now() + 10 * 60 * 1000);
      await flight.save();
    }

    const latestFlight = await Flight.findOne({ flight_id });

    if (!latestFlight || typeof latestFlight.current_price !== "number") {
      return res.status(500).json({
        error: "Invalid flight pricing data",
      });
    }

    const final_price = latestFlight.current_price;
    const user = await User.findOneAndUpdate(
      { _id: user_id, wallet_balance: { $gte: final_price } },
      { $inc: { wallet_balance: -final_price } },
      { new: true }
    );

    if (!user) {
      return res
        .status(400)
        .json({ error: `Insufficient wallet balance. Need ${final_price}` });
    }

    const pnr = generatePNR();
    const booking = await Booking.create({
      user_id,
      flight_id,
      airline: latestFlight.airline,
      departure_city: latestFlight.departure_city,
      arrival_city: latestFlight.arrival_city,
      passenger_name,
      amount_paid: final_price,
      pnr,
    });

    const ticketFolder = process.env.TICKET_PATH || path.resolve("./tickets");
    const pdfPath = path.join(ticketFolder, `${pnr}.pdf`);
    await createTicketPDF(booking, pdfPath);

    booking.ticket_pdf_path = `/tickets/${pnr}.pdf`;
    await booking.save();

    return res.json({ booking, wallet_balance: user.wallet_balance });
  } catch (error) {
    console.error("Create Booking error:", error);
    return res.status(500).json({ error: "Server error during booking" });
  }
};

const getBookingByUser = async (req, res) => {
  try {
    const filter = {};
    if (req.query.user_id) {
      filter.user_id = req.query.user_id;
    }
    const bookings = await Booking.find(filter)
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ bookings });
  } catch (error) {
    console.error("getBookingsByUser error:", error);
    return res
      .status(500)
      .json({ error: "Server error while fetching bookings" });
  }
};

const downloadTicket = async (req, res) => {
  try {
    const pnr = req.params.pnr;
    const booking = await Booking.findOne({ pnr });
    if (!booking) return res.status(404).json({ error: "Booking not found" });

    const fs = require("fs");
    const ticketPath = path.resolve(
      process.env.TICKET_PATH || "./tickets",
      `${pnr}.pdf`
    );
    if (!fs.existsSync(ticketPath))
      return res.status(404).json({ error: "PDF not found" });

    return res.sendFile(ticketPath);
  } catch (err) {
    console.error("downloadTicket error:", err);
    return res.status(500).json({ error: "Server error fetching ticket" });
  }
};

module.exports = { createBooking, getBookingByUser, downloadTicket };
