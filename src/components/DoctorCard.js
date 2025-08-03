import React from "react";
import { useNavigate } from "react-router-dom";
import "./DoctorCard.css";

function DoctorCard({ doctor }) {
  const navigate = useNavigate();

  const handleBooking = () => {
    navigate(`/book/${doctor.id}`);
  };

  return (
    <div className="doctor-card">
      <h3>{doctor.name}</h3>
      <p>Specialization: {doctor.specialization}</p>
      <p>Experience: {doctor.experience}</p>
      <p>Rating: ⭐ {doctor.rating}</p>
      <button onClick={handleBooking}>Book Appointment</button>
    </div>
  );
}

export default DoctorCard;
