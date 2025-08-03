import React, { useState, useEffect } from "react";
import DoctorCard from "../components/DoctorCard";
import doctorsData from "../data/doctors.json";
import "./Home.css";

function Home() {
  const [search, setSearch] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState([]);

  useEffect(() => {
    const filtered = doctorsData.filter((doctor) =>
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredDoctors(filtered);
  }, [search]);

  return (
    <div className="home-container">
      <h1>Available Doctors</h1>
      <input
        type="text"
        placeholder="Search by name or specialization"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="doctor-list">
        {filteredDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}

export default Home;
    