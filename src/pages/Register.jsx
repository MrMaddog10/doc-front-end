import React, { useState } from "react";
import "./Register.css";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!username || !email || !password || !confirmPassword) {
      setMessage("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match ❌");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await api.post("/auth/register", {
        name: username,
        email,
        password,
      });

      if (response.data.success) {
        alert("Registration Successful ✅");
        navigate("/login");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-container">
      <div className="auth-container">
        {/* LEFT PANEL */}
        <div className="left-panel">
          <h1>Welcome Back!</h1>
          <p>
            To keep connected with us please
            <br />
            login with your official email
          </p>
          <button className="signin-btn" onClick={() => navigate("/login")}>
            Sign In
          </button>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <h2>REGISTER</h2>
          <form onSubmit={handleRegister} className="w-full max-w-sm">
            <div className="input-group">
              <input
                type="text"
                placeholder="Full Name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <input
                type="email"
                placeholder="Official Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="input-group password-group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span
                className="eye-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="input-group password-group">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <span
                className="eye-icon"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <button
              type="submit"
              className="verify-btn"
              disabled={loading}
              style={{ marginTop: '20px' }}
            >
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>

          {message && <p className="message" style={{ marginTop: '10px' }}>{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default Register;
