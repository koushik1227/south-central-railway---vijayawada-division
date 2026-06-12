import { io } from "socket.io-client";
import LiveTracking from "./LiveTracking";
import scrLogo from "../assets/scr-logo.png";
import AdminDashboard from "./AdminDashboard";
import { useState, useEffect } from "react";

function MainDashboard() {
  const [time, setTime] = useState(new Date());
  const [search, setSearch] = useState("");

  const [selectedTrain, setSelectedTrain] =
    useState(null);

    const [liveTrain, setLiveTrain] =
  useState(null);

  const [complaint, setComplaint] = useState({
    name: "",
    trainNo: "",
    type: "",
    description: "",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);
useEffect(() => {
  const socket = io("http://localhost:5000");

  socket.on("trainUpdate", (data) => {
    console.log("Train Update:", data);
    setLiveTrain(data);
  });

  return () => {
    socket.disconnect();
  };
}, []);
 const trains = [
  {
    trainNo: "12727",
    trainName: "Godavari Express",
    platform: "3",
    status: "Running",
    currentStation: "Eluru",
    nextStation: "Rajahmundry",
    speed: "72 km/h",
    eta: "10:25 AM",
    delay: "5 mins",
    route: [
      "Vijayawada",
      "Eluru",
      "Rajahmundry",
      "Samalkot",
      "Visakhapatnam",
    ],
  },

  {
    trainNo: "12796",
    trainName: "Intercity Express",
    platform: "1",
    status: "Running",
    currentStation: "Tenali",
    nextStation: "Bapatla",
    speed: "65 km/h",
    eta: "11:10 AM",
    delay: "On Time",
    route: [
      "Vijayawada",
      "Tenali",
      "Bapatla",
      "Ongole",
      "Nellore",
    ],
  },

  {
    trainNo: "12805",
    trainName: "Janmabhoomi Express",
    platform: "2",
    status: "Running",
    currentStation: "Rajahmundry",
    nextStation: "Samalkot",
    speed: "80 km/h",
    eta: "09:45 AM",
    delay: "2 mins",
    route: [
      "Visakhapatnam",
      "Anakapalle",
      "Tuni",
      "Samalkot",
      "Rajahmundry",
    ],
  },

  {
    trainNo: "12718",
    trainName: "Ratnachal Express",
    platform: "5",
    status: "Running",
    currentStation: "Ongole",
    nextStation: "Nellore",
    speed: "78 km/h",
    eta: "01:30 PM",
    delay: "On Time",
    route: [
      "Vijayawada",
      "Tenali",
      "Ongole",
      "Nellore",
      "Chennai",
    ],
  },
];
  const filteredTrains = trains.filter(
    (train) =>
      train.trainName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      train.trainNo.includes(search)
  );

  const trackTrain = () => {
    const foundTrain = trains.find(
      (train) =>
        train.trainNo === search ||
        train.trainName
          .toLowerCase()
          .includes(search.toLowerCase())
    );

    setSelectedTrain(foundTrain || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/complaints",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            passengerName: complaint.name,
            trainNumber: complaint.trainNo,
            complaintType: complaint.type,
            description:
              complaint.description,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(
          "Complaint Submitted Successfully!"
        );

        setComplaint({
          name: "",
          trainNo: "",
          type: "",
          description: "",
        });
      } else {
        alert("Failed to submit complaint");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };
  const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  window.location.reload();
};

  return (
    <div>
      {/* NAVBAR */}
      
        <nav
  className="navbar"
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
  }}
>
  <img
    src={scrLogo}
    alt="SCR Logo"
    style={{
      width: "50px",
      height: "50px",
      borderRadius: "50%",
      background: "white",
      padding: "3px",
    }}
  />

  <h1
    style={{
      margin: 0,
      color: "white",
    }}
  >
    SCR
  </h1>
</div>

  <button
    onClick={handleLogout}
    style={{
      background: "#dc3545",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
    }}
  >
    Logout
  </button>


        <div
  className="nav-links"
  style={{
    display: "flex",
    gap: "30px",
    alignItems: "center",
  }}
>
          <a href="#">Home</a>
          <a href="#">Alerts</a>
          <a href="#">Live Tracking</a>
          <a href="#">Complaints</a>
          <a href="#">Dashboard</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="overlay">
          <div className="hero-content">
            <h1>
              SMART SOUTH CENTRAL RAILWAY
            </h1>

            <p>
              Real-Time Railway Management
              System
              <br />
              for Vijayawada Division
            </p>
          </div>
        </div>
      </section>

      {/* DASHBOARD */}
      <section className="dashboard">
        <h2>Live Railway Dashboard</h2>

        <div className="stats-grid">
          <div className="stat-card">
            <h1>120</h1>
            <p>Total Trains</p>
          </div>

          <div className="stat-card">
            <h1>102</h1>
            <p>Running Trains</p>
          </div>

          <div className="stat-card">
            <h1>18</h1>
            <p>Delayed Trains</p>
          </div>

          <div className="stat-card">
            <h1>24,560</h1>
            <p>Passengers Today</p>
          </div>
        </div>
      </section>

      {/* CLOCK */}
      <section className="card-section">
        <div className="card">
          <h2> Live Railway Time</h2>

          <h1>
            {time.toLocaleTimeString()}
          </h1>

          <p>
            {time.toLocaleDateString(
              "en-IN",
              {
                weekday: "long",
                day: "2-digit",
                month: "long",
                year: "numeric",
              }
            )}
          </p>
        </div>
      </section>

    <section className="card-section">
  <div className="tracking-card glass-card">

    <h2>Train Operations Monitoring</h2>

    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter Train Number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
        className="submit-btn"
        onClick={trackTrain}
      >
        Track Train
      </button>
    </div>

    {selectedTrain && (
      <div className="train-result-card">

        <h3>{selectedTrain.trainName}</h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >

          <div className="metric-card">
            <span>Train No</span>
            <h4>{selectedTrain.trainNo}</h4>
          </div>

          <div className="metric-card">
            <span>Current Station</span>
            <h4>{selectedTrain.currentStation}</h4>
          </div>

          <div className="metric-card">
            <span>Next Station</span>
            <h4>{selectedTrain.nextStation}</h4>
          </div>

          <div className="metric-card">
            <span>Speed</span>
            <h4>{selectedTrain.speed}</h4>
          </div>

          <div className="metric-card">
            <span>ETA</span>
            <h4>{selectedTrain.eta}</h4>
          </div>

          <div className="metric-card">
            <span>Delay</span>
            <h4
              style={{
                color:
                  selectedTrain.delay === "On Time"
                    ? "green"
                    : "orange",
              }}
            >
              {selectedTrain.delay}
            </h4>
          </div>

          <div className="metric-card">
            <span>Status</span>
            <h4
              style={{
                color:
                  selectedTrain.status === "Running"
                    ? "green"
                    : "red",
              }}
            >
              {selectedTrain.status}
            </h4>
          </div>

        </div>
      </div>
    )}

  </div>
</section>

{selectedTrain && (
  <div className="route-container">

    <h3>Route Progress</h3>

    <div className="route-track">

      {selectedTrain.route.map((station, index) => (
        <div
          key={index}
          className={
            station === selectedTrain.currentStation
              ? "route-station active"
              : "route-station"
          }
        >
          <div className="route-dot"></div>
          <span>{station}</span>
        </div>
      ))}

    </div>

  </div>
)}
{/* PLATFORM STATUS */}
<section className="card-section">
  <div className="card">
    <h2> Platform Status Board</h2>

    <div className="platform-grid">

      <div className="platform-card">
        <h3>PF-1</h3>
        <p>Intercity Express</p>
        <span className="running">
          Running
        </span>
      </div>

      <div className="platform-card">
        <h3>PF-2</h3>
        <p>Janmabhoomi Express</p>
        <span className="arrived">
          Arrived
        </span>
      </div>

      <div className="platform-card">
        <h3>PF-3</h3>
        <p>Godavari Express</p>
        <span className="running">
          Running
        </span>
      </div>

      <div className="platform-card">
        <h3>PF-4</h3>
        <p>Ratnachal Express</p>
        <span className="delayed">
          Delayed
        </span>
      </div>

    </div>
  </div>
</section>
{/* ANNOUNCEMENTS */}
<section className="card-section">
  <div className="card">
    <h2> Railway Announcements</h2>

    <div className="announcement-box">
      <p> Godavari Express delayed by 5 minutes.</p>
      <p> Platform 2 maintenance scheduled at 8 PM.</p>
      <p> Heavy rainfall alert between Vijayawada and Eluru.</p>
      <p> Janmabhoomi Express arrived on Platform 2.</p>
    </div>
  </div>
</section>

      {/* COMPLAINT PORTAL */}
      <section className="card-section">
        <div className="card">
          <h2> Register Complaint</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Passenger Name"
              value={complaint.name}
              onChange={(e) =>
                setComplaint({
                  ...complaint,
                  name: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Train Number"
              value={complaint.trainNo}
              onChange={(e) =>
                setComplaint({
                  ...complaint,
                  trainNo: e.target.value,
                })
              }
            />

            <select
              value={complaint.type}
              onChange={(e) =>
                setComplaint({
                  ...complaint,
                  type: e.target.value,
                })
              }
            >
              <option value="">
                Select Complaint Type
              </option>
              <option>Cleanliness</option>
              <option>Water Issue</option>
              <option>Security</option>
              <option>Medical</option>
              <option>Other</option>
            </select>

            <textarea
              rows="4"
              placeholder="Complaint Description"
              value={complaint.description}
              onChange={(e) =>
                setComplaint({
                  ...complaint,
                  description:
                    e.target.value,
                })
              }
            />

            <button
              type="submit"
              className="submit-btn"
            >
              Submit Complaint
            </button>
          </form>
        </div>
      </section>

      <footer>
        <h3>
           Smart South Central Railway
        </h3>

        <p>
          Vijayawada Division Control
          Dashboard
        </p>

        <p>
          © 2026 South Central Railway
        </p>
        <AdminDashboard />
      </footer>
    </div>
  );
}

export default MainDashboard;