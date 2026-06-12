import { useState } from "react";

function ComplaintPortal() {
  const [formData, setFormData] = useState({
    name: "",
    trainNo: "",
    issue: "",
    description: "",
  });

  const [complaints, setComplaints] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.trainNo ||
      !formData.issue ||
      !formData.description
    ) {
      alert("Please fill all fields");
      return;
    }

    setComplaints([
      ...complaints,
      {
        ...formData,
        status: "Pending",
      },
    ]);

    setFormData({
      name: "",
      trainNo: "",
      issue: "",
      description: "",
    });

    alert("Complaint Submitted Successfully");
  };

  return (
    <section className="card-section">
      <div className="card">
        <h2>📢 Complaint Portal</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Passenger Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Train Number"
            value={formData.trainNo}
            onChange={(e) =>
              setFormData({
                ...formData,
                trainNo: e.target.value,
              })
            }
          />

          <select
            value={formData.issue}
            onChange={(e) =>
              setFormData({
                ...formData,
                issue: e.target.value,
              })
            }
          >
            <option value="">Select Issue</option>
            <option>Cleanliness</option>
            <option>Water</option>
            <option>Security</option>
            <option>Medical</option>
            <option>Others</option>
          </select>

          <textarea
            placeholder="Describe the issue..."
            rows="4"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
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

        <h3 style={{ marginTop: "30px" }}>
          Registered Complaints
        </h3>

        {complaints.map((item, index) => (
          <div
            key={index}
            className="complaint-card"
          >
            <h4>{item.name}</h4>

            <p>
              Train: {item.trainNo}
            </p>

            <p>
              Issue: {item.issue}
            </p>

            <p>
              Status: {item.status}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ComplaintPortal;