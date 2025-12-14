const express = require("express");
const {createBooking,downloadTicket,getBookingByUser} = require("../controllers/Booking");

const router = express.Router();

router.post("/", createBooking);

router.get("/", getBookingByUser);

router.get("/:pnr/ticket", downloadTicket);

module.exports = router;
