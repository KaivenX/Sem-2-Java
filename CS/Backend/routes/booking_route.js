const express = require("express")
const router = express.Router()
const booking_controller = require("../controllers/booking_controller")
const auth = require("../middlewares/auth")

router.use(auth)

router.get("/", booking_controller.allBookings)
router.get("/:id", booking_controller.getBookingById)
router.post("/", booking_controller.createBooking)
router.put("/:id", booking_controller.updateBooking)
router.delete("/:id", booking_controller.deleteBooking)

module.exports = router
