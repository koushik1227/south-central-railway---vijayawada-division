import { useEffect, useState } from "react";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/complaints"
      );

      const data = await res.json();

      setComplaints(data);
    } catch (error) {
      console.error(error);
    }
  };

  const resolveComplaint = async (id) => {
    try {
      await fetch(
        `http://localhost:5000/api/complaints/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: "Resolved",
          }),
        }
      );

      fetchComplaints();
    } catch (error) {
      console.error(error);
    }
  };

  const totalComplaints = complaints.length;

  const resolvedComplaints = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  const pendingComplaints = complaints.filter(
    (c) => c.status !== "Resolved"
  ).length;

  return (
    <section className="card-section">
      <div className="card">

        {/* Statistics Cards */}
        <div
  className="stats-container"
  style={{
    display: "flex",
    gap: "20px",
    justifyContent: "space-between",
    marginBottom: "40px",
  }}
>

          <div
  className="stat-card total"
  style={{ flex: 1 }}
>
            <h3
              style={{
                color: "#233b84",
                fontSize: "38px",
                margin: 0,
              }}
            >
              {totalComplaints}
            </h3>

            <p
              style={{
                color: "#333",
                marginTop: "10px",
                fontWeight: "600",
              }}
            >
              📋 Total Complaints
            </p>
          </div>

          <div
  className="stat-card pending"
  style={{ flex: 1 }}
>
            <h3
              style={{
                color: "orange",
                fontSize: "38px",
                margin: 0,
              }}
            >
              {pendingComplaints}
            </h3>

            <p
              style={{
                color: "#333",
                marginTop: "10px",
                fontWeight: "600",
              }}
            >
              ⏳ Pending
            </p>
          </div>

          <div
  className="stat-card resolved"
  style={{ flex: 1 }}
>

            <h3
              style={{
                color: "green",
                fontSize: "38px",
                margin: 0,
              }}
            >
              {resolvedComplaints}
            </h3>

            <p
              style={{
                color: "#333",
                marginTop: "10px",
                fontWeight: "600",
              }}
            >
             ✅ Resolved
            </p>
          </div>

        </div>
<input
  type="text"
  placeholder=" Search complaints..."
  style={{
    width: "100%",
    padding: "12px 15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    marginBottom: "20px",
    fontSize: "16px",
  }}
/>
        <h2> Admin Complaint Dashboard</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Train</th>
              <th>Type</th>
              <th>Description</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((item) => (
              <tr key={item._id}>
                <td style={{ color: "black" }}>
                  {item.passengerName}
                </td>

                <td style={{ color: "black" }}>
                  {item.trainNumber}
                </td>

                <td style={{ color: "black" }}>
                  {item.complaintType}
                </td>

                <td style={{ color: "black" }}>
                  {item.description}
                </td>

                <td
                  style={{
                    color:
                      item.status === "Resolved"
                        ? "green"
                        : "orange",
                    fontWeight: "bold",
                  }}
                >
                  <span
  style={{
    background:
      item.status === "Resolved"
        ? "#d4edda"
        : "#fff3cd",
    color:
      item.status === "Resolved"
        ? "#155724"
        : "#856404",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "bold",
  }}
>
  {item.status === "Resolved"
    ? "🟢 Resolved"
    : "🟠 Pending"}
</span>
                </td>

                <td>
                  {item.status !== "Resolved" ? (
                    <button
                      onClick={() =>
                        resolveComplaint(item._id)
                      }
                      style={{
                        background: "green",
                        color: "white",
                        border: "none",
                        padding: "8px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      Resolve
                    </button>
                  ) : (
                    <span
                      style={{
                        color: "green",
                        fontWeight: "bold",
                      }}
                    >
                      ✓ Done
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </section>
  );
}

export default AdminDashboard;