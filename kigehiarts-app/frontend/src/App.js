import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [services, setServices] = useState([]);
  const [selected, setSelected] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/services")
      .then(res => setServices(res.data))
      .catch(err => console.log(err));
  }, []);

  const book = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/book", {
        service_id: selected.id,
        date,
        time
      });
      alert("Booking successful!");
    } catch (err) {
      alert("Booking failed");
    }
  };

  return (
    <div className="container">
      <h1 className="title">KIGEHIARTS</h1>
      <p className="subtitle">Choose Your Perfect Look</p>

      {!selected && (
        <div className="grid">
          {services.map(service => (
            <div className="card" key={service.id}>
              <img src={service.image} alt="" />
              <h3>{service.name}</h3>
              <p>Ksh {service.price}</p>
              <button onClick={() => setSelected(service)}>
                View & Book
              </button>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div className="booking">
          <h2>{selected.name}</h2>

          <label>Date</label>
          <input type="date" onChange={e => setDate(e.target.value)} />

          <label>Time</label>
          <input type="time" onChange={e => setTime(e.target.value)} />

          <button className="pay" onClick={book}>
            Process Booking
          </button>

          <button onClick={() => setSelected(null)}>
            Back
          </button>
        </div>
      )}
    </div>
  );
}

export default App;