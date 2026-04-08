import React, { useState } from "react";
import "./Login.css";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError("");

    try {
      console.log(`[FRONTEND] Logging in: ${loginData.email}`);
      const response = await api.post("/auth/login", loginData);
      
      console.log("Login Response Payload:", response.data); 

      if (response.data.success) {
        const token = response.data.data.token;
        const user = response.data.data;
        
        // Use the isAdmin flag directly from the secure server response
        const isAdmin = user.isAdmin === true;

        console.log(`[FRONTEND] Server-Verified Role - isAdmin: ${isAdmin}`);

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify({
          id: user.id || user._id, 
          name: user.name,
          email: user.email,
          isAdmin: isAdmin
        }));

        if (isAdmin) {
          alert(`IDENTITY VERIFIED: ADMIN ACCESS GRANTED ✅`);
          navigate("/admin/dashboard");
        } else {
          alert("EMPLOYEE PORTAL ACCESS ✅");
          navigate("/upload");
        }
      }
    } catch (err) {
      console.error("[FRONTEND] Login Error:", err);
      setError(err.response?.data?.message || "Invalid Credentials ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      {/* LEFT WHITE FORM */}
      <div className="auth-box">
        <div className="form-section">
          <h2>PORTAL ACCESS</h2>

          <form onSubmit={(e) => handleLogin(e, false)}>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            {error && <p style={{ color: "red", fontSize: "0.9rem", marginBottom: "10px" }}>{error}</p>}

            <div className="login-actions">
              <button type="submit" className="primary-btn" disabled={loading}>
                {loading ? "Verifying..." : "Sign In ✅"}
              </button>
            </div>
          </form>
          
          <p style={{ marginTop: "15px", fontSize: "0.9rem" }}>
            Don't have an account? <span onClick={() => navigate("/register")} style={{ color: "#007bff", cursor: "pointer", fontWeight: "bold" }}>Sign Up</span>
          </p>
        </div>

        {/* RIGHT GREEN PANEL */}
        <div className="green-section">
          <h1>Welcome Back!</h1>
          <p>
            Login with your registered <br />
            email and password
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
