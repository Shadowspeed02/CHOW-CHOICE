import React from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Reservation = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleReservation = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      // Check if all fields are filled
      if (!firstName || !lastName || !email || !date || !time || !phone) {
        toast.error("Please fill in all fields");
        return;
      }

      // Validate first name and last name length
      if (firstName.length < 3 || firstName.length > 30) {
        toast.error("First name must be between 3 and 30 characters");
        return;
      }
      if (lastName.length < 3 || lastName.length > 30) {
        toast.error("Last name must be between 3 and 30 characters");
        return;
      }

      // Validate phone number length
      const phoneStr = phone.toString().replace(/\D/g, ''); // Remove non-digits
      if (phoneStr.length !== 11) {
        toast.error("Phone number must be exactly 11 digits");
        return;
      }

      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        toast.error("Please enter a valid email address");
        return;
      }

      console.log("Submitting reservation with data:", {
        firstName,
        lastName,
        email,
        date,
        time,
        phone: phoneStr
      });
      
      // First try to check if server is reachable
      try {
        await axios.get("http://localhost:5000");
      } catch (error) {
        console.error("Server connection test failed:", error);
        toast.error("Could not connect to server. Please make sure the backend server is running.");
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/api/v1/reservation/send",
        { firstName, lastName, email, phone: phoneStr, date, time },
        {
          headers: {
            "Content-Type": "application/json",
          }
        }
      );
      
      const { data } = response;
      if (data.success) {
        toast.success(data.message);
        setFirstName("");
        setLastName("");
        setPhone("");
        setEmail("");
        setTime("");
        setDate("");
        navigate("/success");
      } else {
        toast.error(data.message || "Failed to make reservation");
      }
    } catch (error) {
      console.error("Reservation error:", error);
      if (error.response) {
        console.error("Response data:", error.response.data);
        toast.error(error.response.data.message || "Failed to make reservation. Please try again.");
      } else if (error.request) {
        console.error("No response received");
        toast.error("Could not connect to the server. Please try again.");
      } else {
        console.error("Error details:", error.message);
        toast.error("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="reservation" id="reservation">
      <div className="container">
        <div className="banner">
          <img src="/reservation.png" alt="res" />
        </div>
        <div className="banner">
          <div className="reservation_form_box">
            <h1>MAKE A RESERVATION</h1>
            <p>For Further Questions, Please Call</p>
            <form onSubmit={handleReservation}>
              <div>
                <input
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
              <div>
                <input
                  type="date"
                  placeholder="Date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
                <input
                  type="time"
                  placeholder="Time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="email_tag"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <button type="submit" disabled={loading}>
                {loading ? "RESERVING..." : "RESERVE NOW"}{" "}
                <span>
                  <HiOutlineArrowNarrowRight />
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
