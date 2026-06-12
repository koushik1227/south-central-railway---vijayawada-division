import "./Login.css";
import scrLogo from "../assets/scr-logo.png";
import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await res.json();

      if (data.message === "Login Successful") {
  localStorage.setItem(
    "isLoggedIn",
    "true"
  );

  alert("Login Successful");

  window.location.reload();
} else {
  alert(data.message);
}
    } catch (err) {
      console.log(err);
    }
  };

  return (
    
  <div className="login-page">
    <div className="login-card">

      <div className="login-logo"><img
  src={scrLogo}
  alt="SCR Logo"
  className="scr-logo"
/></div>

      <h1 className="login-title">
  SOUTH CENTRAL RAILWAY
</h1>

<p className="login-subtitle">
  Vijayawada Division
</p>

<p
  style={{
    color: "white",
    marginBottom: "25px",
    fontSize: "14px",
  }}
>
  Smart Railway Management System
</p>

      <form onSubmit={handleLogin}>
        <input
          className="login-input"
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          className="login-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="login-btn"
          type="submit"
        >
          Login to Dashboard
        </button>
      </form>

      <div className="login-footer">
        Vijayawada Division • South Central Railway
      </div>

    </div>
  </div>
);

  }

  export default Login;