import { useState } from "react";
import "./Auth.css";

export default function Auth() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className={`container ${isActive ? "active" : ""}`}>
      {/* REGISTER FORM */}
      <div className="form-container sign-up">
        <form>
          <h2>Create Account</h2>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <input type="text" placeholder="Phone Number" required />
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Confirm Password" required />
          <button type="submit">SIGN UP</button>
        </form>
      </div>

      {/* LOGIN FORM */}
      <div className="form-container sign-in">
        <form>
          <h2>Sign In</h2>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">SIGN IN</button>
        </form>
      </div>

      {/* GREEN OVERLAY */}
      <div className="overlay-container">
        <div className="overlay">
          <div className="overlay-panel overlay-left">
            <h1>Welcome Back!</h1>
            <p>To keep connected with us please login</p>
            <button onClick={() => setIsActive(false)}>SIGN IN</button>
          </div>

          <div className="overlay-panel overlay-right">
            <h1>Hello, Friend!</h1>
            <p>Enter your details and start journey with us</p>
            <button onClick={() => setIsActive(true)}>SIGN UP</button>
          </div>
        </div>
      </div>
    </div>
  );
}
