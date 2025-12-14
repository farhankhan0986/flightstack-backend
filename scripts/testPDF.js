const createTicketPDF = require("../utils/pdf");
const generatePNR = require("../utils/pnr");
const path = require("path");

async function run() {
  const pnr = generatePNR();
  const booking = {
    pnr,
    passenger_name: "Test Passenger",
    airline: "XAir",
    flight_id: "XT101",
    departure_city: "DEL",
    arrival_city: "BOM",
    amount_paid: 2400,
    booking_date: new Date()
  };
  const out = path.resolve("./tickets", `${pnr}.pdf`);
  await createTicketPDF(booking, out);
  console.log("Wrote PDF:", out);
}

run().catch(console.error);
