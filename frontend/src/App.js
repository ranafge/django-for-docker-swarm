import React, { useEffect, useState } from "react";
import axios from "axios";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import LoginPage from "./LoginPage";
import ProfilePage from "./ProfilePage";
import SignupPage from "./SignupPage";

axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);
  const [csrfToken, setCsrfToken] = useState("");
  const [csrfReady, setCsrfReady] = useState(false);

  // Fetch CSRF token
  useEffect(() => {
    async function getCSRF() {
      try {
        const res = await axios.get("http://localhost:8000/api/get-csrf/");
        axios.defaults.headers.post["X-CSRFToken"] = res.data.csrfToken;
        setCsrfToken(res.data.csrfToken);
        setCsrfReady(true);
      } catch (err) {
        console.log("CSRF fetch error:", err);
      }
    }
    getCSRF();
  }, []);

  // Fetch user profile if already logged in
  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await axios.get("http://localhost:8000/profile/");
        setUser(res.data);
      } catch {
        setUser(null);
      }
    }
    if (csrfReady) fetchProfile();
  }, [csrfReady]);

  return (
    <Router>
      <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

        {/* Header */}
        <header
          style={{
            backgroundColor: "#007bff",
            color: "white",
            padding: "15px 20px",
            textAlign: "center",
            fontSize: "20px"
          }}
        >
          <div>My Awesome App</div>

          {/* Navigation Links */}
          <nav style={{ marginTop: "10px" }}>
            <Link to="/" style={{ color: "white", marginRight: "15px" }}>Login</Link>
            <Link to="/signup" style={{ color: "white" }}>Signup</Link>
          </nav>
        </header>

        {/* Main content */}
        <main style={{ flex: "1", padding: "20px" }}>
          <Routes>

            {/* Login route */}
            <Route
              path="/"
              element={
                user ? (
                  <ProfilePage user={user} setUser={setUser} csrfToken={csrfToken} csrfReady={csrfReady} />
                ) : (
                  <LoginPage setUser={setUser} csrfToken={csrfToken} csrfReady={csrfReady} />
                )
              }
            />

            {/* Signup route */}
            <Route
              path="/signup"
              element={
                <SignupPage csrfToken={csrfToken} csrfReady={csrfReady} />
              }
            />

          </Routes>
        </main>

        {/* Footer */}
        <footer
          style={{
            backgroundColor: "#f1f1f1",
            textAlign: "center",
            padding: "10px",
            fontSize: "14px"
          }}
        >
          © 2025 Rana's App. All rights reserved.
        </footer>
      </div>
    </Router>
  );
}

export default App;
