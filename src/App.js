import React, { useState } from "react";
import EarthquakeList from "./components/EarthquakeList";
import mockEarthquakeData from "./data/mockEarthquakeData";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  
  const filteredQuakes = mockEarthquakeData.filter((quake) =>
    quake.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Earthquake Visualizer</h1>
      <input
        type="text"
        placeholder="Search location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <EarthquakeList quakes={filteredQuakes} />
    </div>
  );
}

export default App;
