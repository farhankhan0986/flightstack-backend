const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

function createTicketPDF(booking, outPath) {
  return new Promise((resolve, reject) => {
    try {
      const dir = path.dirname(outPath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

      const doc = new PDFDocument({ size: "A4", margin: 50 });
      const stream = fs.createWriteStream(outPath);
      doc.pipe(stream);

      doc.fontSize(20).text("FlightStack - Ticket", { align: "center" }).moveDown(1);
      doc.fontSize(12).text(`PNR: ${booking.pnr}`);
      doc.text(`Passenger: ${booking.passenger_name}`);
      doc.text(`Airline: ${booking.airline} ${booking.flight_id ? `(${booking.flight_id})` : ""}`);
      doc.text(`Route: ${booking.departure_city} - ${booking.arrival_city}`);
      doc.text(`Amount Paid: INR ${booking.amount_paid}`);
      doc.text(`Booking Date: ${new Date(booking.booking_date).toLocaleString()}`);
      doc.moveDown(1);
      doc.fontSize(10).fillColor("gray").text("Thank you for booking with FlightStack.", { align: "center" });
      doc.moveDown(0.5);
      doc.text("Present this ticket during travel. This is a system-generated ticket.", { align: "center" });
      doc.end();

      stream.on("finish", () => resolve(outPath));
      stream.on("error", (err) => reject(err));
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = createTicketPDF;
