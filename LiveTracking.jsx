import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function LiveTracking() {
  const [train, setTrain] = useState(null);

  useEffect(() => {
    socket.on("trainUpdate", (data) => {
      setTrain(data);
    });

    return () => {
      socket.off("trainUpdate");
    };
  }, []);

  if (!train) {
    return (
      <div style={{ textAlign: "center" }}>
        Loading Train Data...
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        marginTop: "20px",
      }}
    >
      <h2>🚆 Live Train Tracking</h2>

      <p>
        <strong>Train No:</strong>{" "}
        {train.trainNo}
      </p>

      <p>
        <strong>Train Name:</strong>{" "}
        {train.trainName}
      </p>

      <p>
        <strong>Current Station:</strong>{" "}
        {train.currentStation}
      </p>

      <p>
        <strong>Next Station:</strong>{" "}
        {train.nextStation}
      </p>

      <p>
        <strong>Speed:</strong>{" "}
        {train.speed} km/h
      </p>
    </div>
  );
}

export default LiveTracking;