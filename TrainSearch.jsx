import { useState } from "react";
import trains from "../data/trains";

function TrainSearch() {
  const [search, setSearch] = useState("");

  const filteredTrains = trains.filter(
    (train) =>
      train.trainName.toLowerCase().includes(search.toLowerCase()) ||
      train.trainNo.includes(search)
  );

  return (
    <div className="card">
      <h2>🚆 Train Search</h2>

      <input
        type="text"
        placeholder="Search by Train Name or Number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredTrains.map((train) => (
          <li key={train.trainNo}>
            {train.trainNo} - {train.trainName}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TrainSearch;