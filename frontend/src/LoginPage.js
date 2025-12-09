import React, { useState } from "react";
import axios from "axios";

function LoginPage({ setUser, csrfToken, csrfReady }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!csrfReady) return;

    try {
      const res = await axios.post(
        "http://localhost:8000/login/",
        { username, password },
        { headers: { "X-CSRFToken": csrfToken }, withCredentials: true }
      );
      setUser({ username: res.data.username, ...res.data });
      setError("");
    } catch {
      setError("Invalid credentials");
    }
  };

  return (
    <div style={{
      maxWidth: "400px",
      margin: "50px auto",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>

      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          disabled={!csrfReady}
          style={{ padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#28a745", color: "white", cursor: "pointer" }}
        >
          Login
        </button>
      </form>

      {error && <p style={{ color: "red", textAlign: "center", marginTop: "15px" }}>{error}</p>}
    </div>
  );
}

export default LoginPage;
