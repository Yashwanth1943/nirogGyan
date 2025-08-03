import React from 'react';
import { useParams } from 'react-router-dom';
import doctors from '../data'; // adjust path if needed

function DoctorDetails() {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id.toString() === id);

  if (!doctor) return <p>Doctor not found</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>{doctor.name}</h2>
      <p><strong>Specialization:</strong> {doctor.specialization}</p>
      <p><strong>Availability:</strong> {doctor.availability}</p>
      <p><strong>Experience:</strong> {doctor.experience} years</p>
      <p><strong>Location:</strong> {doctor.location}</p>
    </div>
  );
}

export default DoctorDetails;
