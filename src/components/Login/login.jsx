import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const navigate = useNavigate();  

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      email === storedUser.email &&
      password === storedUser.password
    ) {
      alert("Login Successful ");
      navigate("/home");  
    } else {
      alert("Invalid Email or Password ");
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h1 className="logo">Fairplay Fantasy</h1>
        <h2>Login to your Account</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="checkbox-container">
            <label>
              <input type="checkbox" />
            </label>
            <span>Forget Password</span>
          </div>

          <button type="submit">Login</button>
        </form>

        <p className="signed-text">
          Dont have an account?{" "}
          <Link to="/signup">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;