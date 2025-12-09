import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "./api/axiosClient";

function SignupPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [csrfToken, setCsrfToken] = useState("");
  const [message, setMessage] = useState("");

  // CSRF TOKEN GET
  useEffect(() => {
    axiosClient
      .get("/get-csrf/")
      .then((res) => {
        setCsrfToken(res.data.csrfToken);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await axiosClient.post(
        "/auth/register/",
        {
          username,
          password,
          email,
        },
        {
          headers: {
            "X-CSRFToken": csrfToken,
          },
        }
      );

      // Success message
      setMessage("Signup successful! Redirecting...");

      // Redirect after 1.5 sec
      setTimeout(() => {
        navigate("/login");
      }, 1500);

      console.log("Signup success:", res.data);
    } catch (error) {
      setMessage("Signup failed!");
      console.log("Signup error:", error.response?.data || error);
    }
  };

  return (
    <div>
      <h2>Signup</h2>

      {/* Show Message */}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default SignupPage;
