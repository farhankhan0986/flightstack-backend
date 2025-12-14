const mongoose = require("mongoose");

const BookingAttemptSchema = new mongoose.Schema({
    flight_id: { 
        type: String,
        required: true,
        index: true
    },
    createdAt: { 
        type: Date,
        default: Date.now,
        index: true 
    }
}, {timestamps: true});

const BookingAttempt = mongoose.model("bookingAttempt", BookingAttemptSchema);

module.exports = BookingAttempt;