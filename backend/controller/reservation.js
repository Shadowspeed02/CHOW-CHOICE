import ErrorHandler from "../middlewares/error.js";
import { Reservation } from "../models/reservation.js";


const send_reservation = async (req, res, next) => {
  try {
    console.log("Received reservation request:", req.body);
    
    const { firstName, lastName, email, date, time, phone } = req.body;
    
    // Validate required fields
    if (!firstName || !lastName || !email || !date || !time || !phone) {
      console.log("Missing required fields");
      return next(new ErrorHandler("Please Fill Full Reservation Form!", 400));
    }

    // Create the reservation
    const reservation = await Reservation.create({
      firstName,
      lastName,
      email,
      date,
      time,
      phone: phone.toString() // Convert phone to string as per schema
    });

    console.log("Reservation created successfully:", reservation);

    res.status(201).json({
      success: true,
      message: "Reservation Sent Successfully!",
      reservation
    });
  } catch (error) {
    console.error("Reservation error:", error);
    
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      console.log("Validation errors:", validationErrors);
      return next(new ErrorHandler(validationErrors.join(', '), 400));
    }

    // Handle other errors
    return next(error);
  }
};


export default send_reservation;

