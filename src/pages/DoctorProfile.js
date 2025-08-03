import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import doctorsData from "../data/doctors.json";
import "./DoctorProfile.css";

function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const doctor = doctorsData.find((doc) => doc.id === id);

  if (!doctor) {
    return <p>Doctor not found</p>;
  }

  return (
    <div className="profile-container">
      <img src={doctor.image} alt={doctor.name} className="profile-image" />
      <h2>{doctor.name}</h2>
      <p><strong>Specialization:</strong> {doctor.specialization}</p>
      <p><strong>Availability:</strong> {doctor.availability}</p>

      <div className="schedule">
        <strong>Available Slots:</strong>
        {doctor.schedule.length > 0 ? (
          <ul>
            {doctor.schedule.map((slot, index) => (
              <li key={index}>{new Date(slot).toLocaleString()}</li>
            ))}
          </ul>
        ) : (
          <p>No available slots</p>
        )}
      </div>

      <button onClick={() => navigate(`/book/${doctor.id}`)}>Book Appointment</button>
    </div>
  );
}

export default DoctorProfile;
