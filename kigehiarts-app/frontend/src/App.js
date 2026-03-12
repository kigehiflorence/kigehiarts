import React, { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Booking from "./components/Booking";
import "./styles/main.css";

function App() {

  const [screen, setScreen] = useState("login");
  const [date, setDate] = useState("");
  const [service, setService] = useState("");

  const handleLogin = () => {
    setScreen("dashboard");
  };

  const handleBook = (selectedService) => {
    setService(selectedService);
    setScreen("booking");
  };

  const handleDateSelect = (selectedDate) => {
    setDate(selectedDate);
  };

  return (
    <div>

      {screen === "login" && (
        <Login onLogin={handleLogin} />
      )}

      {screen === "dashboard" && (
        <Dashboard onBook={handleBook} />
      )}

      {screen === "booking" && (
        <Booking
          service={service}
          date={date}
          setDate={handleDateSelect}
        />
      )}

    </div>
  );
}

export default App;