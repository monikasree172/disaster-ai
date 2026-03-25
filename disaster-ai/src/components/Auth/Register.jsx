import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ STUDENT REGISTER LAMBDA URL
  const REGISTER_API =
    "https://5scvwolqgv5f4pe2agr6p2bzxy0klykg.lambda-url.ap-south-1.on.aws/";

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch(REGISTER_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      // 🔥 IMPORTANT FIX (prevents false network error)
      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registration successful!");
      navigate("/"); // go to login page

    } catch (err) {
      console.error("Network error:", err);
      alert("Unable to connect to server");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Student Registration</h2>

        <form onSubmit={handleRegister}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Registering..." : "Register"}
          </button>
        </form>

        <p>
          Already registered?{" "}
          <span
            style={{ color: "red", cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>

      <style>{`
        .register-container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #121212;
          color: white;
        }
        .register-card {
          background: #1e1e1e;
          padding: 40px;
          border-radius: 10px;
          width: 350px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }
        input {
          width: 100%;
          padding: 12px;
          margin: 10px 0;
          border-radius: 6px;
          border: none;
          background: #2a2a2a;
          color: white;
        }
        button {
          width: 100%;
          padding: 12px;
          background: #e74c3c;
          border: none;
          border-radius: 6px;
          color: white;
          font-weight: bold;
          cursor: pointer;
        }
        button:disabled {
          background: #555;
        }
      `}</style>
    </div>
  );
}

export default Register;
