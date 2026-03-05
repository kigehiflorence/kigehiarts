import React from "react";
import "../styles/main.css";

function Login() {
  return (
    <div className="login-container">
      <div className="login-card">
        <h1>KigehiArts</h1>

        <input
          className="login-input"
          type="text"
          placeholder="Username"
        />

        <input
          className="login-input"
          type="password"
          placeholder="Password"
        />

        <button className="login-btn">
          Login
        </button>

        <p>
          Not a member? <span style={{color:"#f27c8b"}}>Sign up</span>
        </p>
      </div>
    </div>
  );
}

export default Login;