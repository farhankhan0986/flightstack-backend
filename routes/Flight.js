const express = require("express")
const {getAllFlights} = require("../controllers/Flight")

const router = express.Router();

router.get("/", getAllFlights);

module.exports = router