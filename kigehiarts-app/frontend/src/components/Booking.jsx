import React from "react";
import "../styles/main.css";

function Booking() {

  return (

    <div className="booking-container">

      <div className="booking-header">
        BOOK APPOINTMENT
      </div>

      <h3>Select Time</h3>

      <div className="time-picker">

        <div className="time-box">09</div>
        <div className="time-box">30</div>
        <div className="time-box">AM</div>

      </div>

      <button className="pay-btn">
        Process To Payment
      </button>

    </div>

  );

}

export default Booking;