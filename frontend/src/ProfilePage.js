// ProfilePage.js
import React, { useState } from "react";
import axios from "axios";

const PLACEHOLDER = "https://via.placeholder.com/150?text=No+Image";

function ProfilePage({ user, setUser }) {
  // ইমেজ লোড স্টেট (avoid layout jump)
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  // যদি user না থাকে, লোডিং দেখাও
  if (!user) {
    return (
      <div style={{
        textAlign: "center",
        marginTop: "120px",
        fontSize: "20px",
        color: "#555"
      }}>
        Loading profile...
      </div>
    );
  }

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:8000/logout/",
        {},
        { withCredentials: true }
      );
      setUser(null);
    } catch (err) {
      console.log("Logout error:", err.response?.data);
    }
  };

  // profile_picture থেকে পূর্ণ URL বানানো — leading slash/without slash দুইটাই handle করে
  const getImageUrl = (path) => {
    if (!path) return PLACEHOLDER;
    if (path.startsWith("http")) return path;
    return `http://localhost:8000${path.startsWith("/") ? "" : "/"}${path}`;
  };

  const imageUrl = imgError ? PLACEHOLDER : getImageUrl(user.profile_picture);

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      paddingTop: 20,          // header safety space
      paddingBottom: 80       // footer safety space (if footer fixed)
    }}>

      <div style={{
        maxWidth: "460px",
        margin: "30px auto",
        padding: "24px 20px",
        border: "1px solid #eee",
        borderRadius: "12px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
        textAlign: "center",
        minHeight: "460px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
        backgroundColor: "#fff",
      }}>

        {/*	Image container - fixed size so layout won't jump */}
        <div style={{
          width: 150,
          height: 150,
          borderRadius: "50%",
          overflow: "hidden",
          backgroundColor: "#f3f4f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
        }}>
          {/* spinner until image loaded */}
          {!imgLoaded && !imgError && (
            <div style={{ fontSize: 12, color: "#888" }}>Loading...</div>
          )}

          <img
            src={imageUrl}
            alt={`${user.username || "profile"} avatar`}
            onLoad={() => setImgLoaded(true)}
            onError={() => { setImgError(true); setImgLoaded(true); }}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: imgLoaded ? "block" : "none"
            }}
          />
        </div>

        {/* Name */}
        <h2 style={{
          margin: "6px 0 2px 0",
          fontSize: 22,
          fontWeight: 700,
          lineHeight: 1.1,
          minHeight: "28px"   // reserve space so text won't jump
        }}>
          { (user.first_name || user.last_name) ? `${user.first_name || ""} ${user.last_name || ""}`.trim() : "Firstname Lastname" }
        </h2>

        {/* Info block */}
        <div style={{ width: "100%", maxWidth: 360, textAlign: "left", marginTop: 6 }}>
          <p style={{ margin: "8px 0", fontSize: 15 }}><strong>Username:</strong> <span style={{ marginLeft: 8 }}>{user.username}</span></p>
          <p style={{ margin: "8px 0", fontSize: 15 }}><strong>Email:</strong> <span style={{ marginLeft: 8 }}>{user.email || "Not provided"}</span></p>
          <p style={{ margin: "8px 0", fontSize: 15 }}><strong>Phone:</strong> <span style={{ marginLeft: 8 }}>{user.phone || "Not provided"}</span></p>
          <p style={{ margin: "8px 0", fontSize: 15 }}><strong>Bio:</strong> <span style={{ marginLeft: 8 }}>{user.bio || "No bio available"}</span></p>
        </div>

        {/* Spacer then logout button pinned to bottom area */}
        <div style={{ flex: 1 }} />

        <button
          onClick={handleLogout}
          style={{
            marginTop: "6px",
            padding: "10px 28px",
            backgroundColor: "#dc3545",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: 15
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default ProfilePage;
