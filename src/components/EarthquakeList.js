import React from "react";

const EarthquakeList = ({ quakes }) => {
  return (
    <div className="quake-list">
      {quakes.map((quake) => (
        <div key={quake.id} className="quake-card">
          <h3>{quake.location}</h3>
          <p><strong>Magnitude:</strong> {quake.magnitude}</p>
          <p><strong>Date:</strong> {quake.date}</p>
        </div>
      ))}
    </div>
  );
};

export default EarthquakeList;
