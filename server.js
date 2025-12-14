const express = require("express")
require('dotenv').config();
const flightRoutes = require("./routes/Flight")
const userRoutes = require("./routes/User")
const bookingRoutes = require("./routes/Booking")
const connectDB = require("./config/db")
const path = require("path");
const cors = require("cors");

const app = express();

connectDB(process.env.MONGO_URI)
.then(()=>console.log("Connected to Database"))
.catch((err)=> console.log(err))

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended: true}));
app.use("/api/flights", flightRoutes);
app.use("/api/booking", bookingRoutes)
app.use("/api/users", userRoutes)
app.use("/tickets", express.static(path.join(__dirname, "tickets")));

const PORT = process.env.PORT || 4000;

app.listen(PORT, ()=>{
    console.log(`Server is listening on http://localhost:${PORT}`)
})