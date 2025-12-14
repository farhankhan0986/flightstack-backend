const connectDB = require("../config/db");
const Flight = require("../models/Flight");
const User = require("../models/User");
const Booking = require("../models/Booking");
const BookingAttempt = require("../models/BookingAttempt");
require("dotenv").config();

const flights = [
  {
    flight_id: "XT101",
    airline: "XAir",
    departure_city: "DELHI",
    arrival_city: "MUMBAI",
    base_price: 2300,
    departure_time: "09:30",
    arrival_time: "11:45",
  },
  {
    flight_id: "XT102",
    airline: "SunWings",
    departure_city: "DELHI",
    arrival_city: "BENGALURU",
    base_price: 2500,
    departure_time: "10:15",
    arrival_time: "12:45",
  },
  {
    flight_id: "XT103",
    airline: "BlueSky",
    departure_city: "MUMBAI",
    arrival_city: "DELHI",
    base_price: 2200,
    departure_time: "13:00",
    arrival_time: "15:10",
  },
  {
    flight_id: "XT104",
    airline: "AeroJet",
    departure_city: "BENGALURU",
    arrival_city: "DELHI",
    base_price: 2400,
    departure_time: "06:45",
    arrival_time: "09:15",
  },
  {
    flight_id: "XT105",
    airline: "CloudAir",
    departure_city: "HYDERABAD",
    arrival_city: "MUMBAI",
    base_price: 2600,
    departure_time: "11:30",
    arrival_time: "13:00",
  },
  {
    flight_id: "XT106",
    airline: "JetLoop",
    departure_city: "PATNA",
    arrival_city: "DELHI",
    base_price: 2100,
    departure_time: "07:20",
    arrival_time: "09:00",
  },
  {
    flight_id: "XT107",
    airline: "AirNova",
    departure_city: "KOLKATA",
    arrival_city: "MUMBAI",
    base_price: 2700,
    departure_time: "14:40",
    arrival_time: "17:30",
  },
  {
    flight_id: "XT108",
    airline: "WindWings",
    departure_city: "DELHI",
    arrival_city: "HYDERABAD",
    base_price: 2450,
    departure_time: "16:00",
    arrival_time: "18:15",
  },
  {
    flight_id: "XT109",
    airline: "Skyline",
    departure_city: "BENGALURU",
    arrival_city: "KOLKATA",
    base_price: 2550,
    departure_time: "08:10",
    arrival_time: "10:50",
  },
  {
    flight_id: "XT110",
    airline: "Nimbus",
    departure_city: "MUMBAI",
    arrival_city: "HYDERABAD",
    base_price: 2350,
    departure_time: "18:30",
    arrival_time: "20:00",
  },
  {
    flight_id: "XT111",
    airline: "Vistara",
    departure_city: "DELHI",
    arrival_city: "PUNE",
    base_price: 2480,
    departure_time: "07:45",
    arrival_time: "09:30",
  },
  {
    flight_id: "XT112",
    airline: "Indigo",
    departure_city: "PUNE",
    arrival_city: "DELHI",
    base_price: 2250,
    departure_time: "19:10",
    arrival_time: "21:00",
  },
  {
    flight_id: "XT113",
    airline: "SpiceJet",
    departure_city: "JAIPUR",
    arrival_city: "MUMBAI",
    base_price: 2190,
    departure_time: "06:30",
    arrival_time: "08:20",
  },
  {
    flight_id: "XT114",
    airline: "GoFirst",
    departure_city: "MUMBAI",
    arrival_city: "JAIPUR",
    base_price: 2350,
    departure_time: "12:15",
    arrival_time: "14:05",
  },
  {
    flight_id: "XT115",
    airline: "AirAsia",
    departure_city: "CHENNAI",
    arrival_city: "BENGALURU",
    base_price: 2100,
    departure_time: "09:00",
    arrival_time: "10:15",
  },
  {
    flight_id: "XT116",
    airline: "Vistara",
    departure_city: "BENGALURU",
    arrival_city: "CHENNAI",
    base_price: 2200,
    departure_time: "17:20",
    arrival_time: "18:35",
  },
  {
    flight_id: "XT117",
    airline: "Indigo",
    departure_city: "DELHI",
    arrival_city: "KOLKATA",
    base_price: 2650,
    departure_time: "15:00",
    arrival_time: "17:10",
  },
  {
    flight_id: "XT118",
    airline: "AirIndia",
    departure_city: "KOLKATA",
    arrival_city: "DELHI",
    base_price: 2550,
    departure_time: "20:30",
    arrival_time: "22:40",
  },
];

const seed = async () => {
  try {
    console.log(" Connecting to Database...");
    await connectDB(process.env.MONGO_URI);
    console.log(" Database Connected");

    console.log(" Clearing old data...");
    await Flight.deleteMany({});
    await User.deleteMany({});
    await Booking.deleteMany({});
    await BookingAttempt.deleteMany({});

    console.log(" Seeding Flights...");
    await Flight.insertMany(
      flights.map((f) => ({
        ...f,
        current_price: f.base_price,
        surge_expires_at: null,
      }))
    );

    console.log(" Creating demo user...");
    const user = await User.create({
      name: "Farhan Abid",
      email: "farhankhan080304@gmail.com",
      wallet_balance: 50000,
    });

    console.log(" User created:", user.email);
    console.log(" Seeding completed successfully");

    process.exit(0);
  } catch (err) {
    console.error(" Seeding failed:", err.message);
    process.exit(1);
  }
};

seed();
