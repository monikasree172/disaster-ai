import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  // 🔗 LOGIN LAMBDA URL
  const LOGIN_API =
    "https://6izr62ankafgckkbtkhsqsmz4u0ixrpq.lambda-url.ap-south-1.on.aws/";

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(LOGIN_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Login failed");
        setIsLoading(false);
        return;
      }

      // ✅ SAVE ROLE + EMAIL (THIS FIXES BLANK ADMIN PAGE)
      localStorage.setItem("role", data.role);
      localStorage.setItem("loggedInEmail", email);

      // 🔀 REDIRECT BASED ON ROLE
      if (data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/student");
      }
    } catch (error) {
      alert("Unable to connect to server");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <span className="logo-icon">⚠️</span>
          <h1>ResilienceDRIVE</h1>
          <p>Disaster Preparedness Portal</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label>School Email</label>
            <input
              type="email"
              value={email}
              placeholder="e.g. admin@school.edu"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={isLoading} className="login-btn">
            {isLoading ? "Authenticating..." : "Sign In"}
          </button>
        </form>

        <div className="login-footer">
          <p>
            Don&apos;t have an account?{" "}
            <span
              className="link"
              onClick={() => navigate("/register")}
            >
              Contact Admin
            </span>
          </p>
        </div>
      </div>

      <style>{`
        .login-container {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #121212;
          color: white;
        }
        .login-card {
          background: #1e1e1e;
          padding: 40px;
          border-radius: 12px;
          width: 100%;
          max-width: 400px;
          border-top: 4px solid #e74c3c;
        }
        .login-header {
          text-align: center;
          margin-bottom: 30px;
        }
        .logo-icon {
          font-size: 40px;
        }
        .input-group {
          margin-bottom: 20px;
        }
        .input-group label {
          display: block;
          margin-bottom: 8px;
          font-size: 13px;
          color: #bbb;
        }
        .input-group input {
          width: 100%;
          padding: 12px;
          background: #2a2a2a;
          border: 1px solid #333;
          border-radius: 6px;
          color: white;
        }
        .login-btn {
          width: 100%;
          padding: 14px;
          background: #e74c3c;
          border: none;
          border-radius: 6px;
          color: white;
          font-weight: bold;
          cursor: pointer;
        }
        .login-btn:disabled {
          background: #555;
        }
        .link {
          color: #e74c3c;
          cursor: pointer;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}

export default Login;
