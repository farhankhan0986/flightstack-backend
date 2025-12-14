const Flight = require("../models/Flight");

const getAllFlights = async (req, res) => {
  try {
    let { departure, arrival } = req.query;
    const filter = {};

    if (departure) {
      filter.departure_city = departure.trim();
    }
    if (arrival) {
      filter.arrival_city = arrival.trim();
    }

    await Flight.updateMany({ surge_expires_at: { $lte: new Date() } }, 
    [ { $set: { current_price: "$base_price", surge_expires_at: null } },
    ],{ updatePipeline: true });

    const allFlights = await Flight.find(filter).limit(15).lean();
    return res.json({ allFlights });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Server error while fetching flights" });
  }
};

module.exports = { getAllFlights };
