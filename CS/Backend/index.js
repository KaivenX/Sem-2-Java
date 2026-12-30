const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config()

const venue_route = require("./routes/venue_route")
const event_route = require("./routes/event_route")
const user_route = require("./routes/user_route")
const booking_route = require("./routes/booking_route")

const app = express()
app.use(express.json())

app.use("/venues", venue_route)
app.use("/events", event_route)
app.use("/user", user_route)
app.use("/bookings", booking_route)

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to MongoDB")
        app.listen(3000, () => console.log("Server running on http://localhost:3000"))
    })
    .catch((err) => console.error("MongoDB connection error:", err))