import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "#2563eb",
        color: "#fff",
      }}
    >
      {/* Logo */}
      <h2 style={{ margin: 0 }}>
        ✈️ TripGenie AI
      </h2>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <NavLink
          to="/"
          style={{ color: "#fff", textDecoration: "none" }}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/upload"
          style={{ color: "#fff", textDecoration: "none" }}
        >
          Upload
        </NavLink>

        <NavLink
          to="/my-trips"
          style={{ color: "#fff", textDecoration: "none" }}
        >
          My Trips
        </NavLink>

        <span>
          👋 {user?.name}
        </span>

        <button
          onClick={handleLogout}
          style={{
            padding: "8px 14px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            background: "#ef4444",
            color: "#fff",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;