import React, { useState } from "react";

function BookingForm() {
  const [name, setName] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Reservation confirmed for ${name} at ${time}!`);
  };

  return (
    <section id="booking" className="booking">
      <h2>Reserve a Table</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />

        <label>Time</label>
        <input
          type="time"
          value={time}
          required
          onChange={(e) => setTime(e.target.value)}
        />

        <button type="submit">Book Now</button>
      </form>
    </section>
  );
}

export default BookingForm;
