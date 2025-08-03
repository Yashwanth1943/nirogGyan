import React, { useState } from "react";

function BookAppointment() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !time) {
      setError("❗ Please select both date and time to proceed.");
      return;
    }
    setError("");
    alert("✅ Appointment booked successfully!");
  };

  return (
    <div style={{ padding: "24px", maxWidth: "400px", margin: "auto" }}>
      <h2 style={{ marginBottom: "16px", textAlign: "center" }}>Book Appointment</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <label>
          Date:
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
            required
          />
        </label>

        <label>
          Time:
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
            required
          />
        </label>

        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "#3b82f6",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Book Now
        </button>

        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      </form>
    </div>
  );
}

export default BookAppointment;
