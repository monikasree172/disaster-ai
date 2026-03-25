import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  const [adminName, setAdminName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [disasterType, setDisasterType] = useState("flood");
  const [status, setStatus] = useState("");
  const [isReady, setIsReady] = useState(false);

  // 🔐 Role + auto setup
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      navigate("/");
      return;
    }

    const savedEmail = localStorage.getItem("loggedInEmail");

    if (savedEmail) {
      setAdminName("Administrator");
      setContactEmail(savedEmail);
      setIsReady(true);
    }
  }, [navigate]);

  // 🚨 Trigger Disaster Alert
  const triggerAlert = () => {
  setStatus("📍 Fetching admin location...");

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      try {
        setStatus("📡 Sending disaster alert...");

        const payload = {
          name: "Admin",
          message: disasterType,
          latitude,
          longitude,
          createdAt: new Date().toISOString(),
          relativeEmail: contactEmail,
        };

        await fetch(
          "https://rvzkcu2rz36renwyssam57mesm0mnkah.lambda-url.ap-south-1.on.aws/",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        setStatus("✅ Alert sent successfully");
      } catch {
        setStatus("❌ Failed to send alert");
      }
    },
    () => {
      setStatus("❌ Location access denied");
    }
  );
};


  if (!isReady) return null;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>ADMIN DISASTER CONTROL</h2>

        <div style={styles.profileBox}>
          <div>
            <div style={styles.name}>{adminName}</div>
            <div style={styles.email}>{contactEmail}</div>
          </div>
          <div style={styles.live}>● LIVE</div>
        </div>

        <label style={styles.label}>SELECT DISASTER TYPE</label>
        <select
          style={styles.select}
          value={disasterType}
          onChange={(e) => setDisasterType(e.target.value)}
        >
          <option value="flood">Flood</option>
          <option value="earthquake">Earthquake</option>
          <option value="tornado">Tornado</option>
          <option value="lightning">Lightning</option>
          <option value="fire">Fire</option>
        </select>

        <button style={styles.alertBtn} onClick={triggerAlert}>
          TRIGGER ALERT
        </button>

        {status && <div style={styles.status}>{status}</div>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#000",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
  },
  card: {
    width: "400px",
    padding: "26px",
    borderRadius: "14px",
    background: "#1a1a1a",
  },
  title: {
    textAlign: "center",
    color: "#ff3b3b",
    marginBottom: "22px",
  },
  profileBox: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "22px",
  },
  name: { color: "#00d4ff", fontWeight: "bold" },
  email: { fontSize: "12px", color: "#aaa" },
  live: { color: "#00ff99", fontSize: "12px" },
  label: {
    fontSize: "11px",
    color: "#888",
    marginBottom: "6px",
  },
  select: {
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    background: "#000",
    color: "#fff",
    borderRadius: "6px",
    border: "1px solid #444",
  },
  alertBtn: {
    width: "100%",
    padding: "16px",
    background: "#ff3333",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  status: {
    marginTop: "18px",
    padding: "10px",
    background: "#222",
    fontSize: "12px",
    color: "#ffa500",
    textAlign: "center",
  },
};

export default Admin;
