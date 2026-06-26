import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await api.post("/auth/login", formData);

      login(data.user, data.token);

      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          background: "#fff",
          borderRadius: "22px",
          padding: "45px",
          boxShadow: "0 20px 45px rgba(0,0,0,.18)",
           transition: "0.3s ease",
        }}
         onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-6px)";
    e.currentTarget.style.boxShadow =
      "0 28px 55px rgba(0,0,0,.22)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow =
      "0 20px 45px rgba(0,0,0,.18)";
  }}
      >
        {/* Header */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "35px",
          }}
        >
          <div
            style={{
              fontSize: "55px",
              marginBottom: "10px",
            }}
          >
            ✈️
          </div>

          <h2
            style={{
              color: "#2563eb",
              margin: "0",
              fontSize: "34px",
              fontWeight: "700",
            }}
          >
            TripGenie AI
          </h2>

          <h1
            style={{
              marginTop: "12px",
              marginBottom: "10px",
              fontSize: "36px",
            }}
          >
            Welcome Back 👋
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "16px",
            }}
          >
            Sign in to continue planning your trips
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
           onFocus={(e) => {
            e.target.style.border = "2px solid #2563eb";
            e.target.style.boxShadow = "0 0 0 4px rgba(37,99,235,.15)";
            }}
            onBlur={(e) => {
            e.target.style.border = "1px solid #cbd5e1";
            e.target.style.boxShadow = "none";
             }}
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "18px",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              outline: "none",
              fontSize: "15px",
              boxSizing: "border-box",
              transition: "all .25s ease",
            }}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            onFocus={(e) => {
            e.target.style.border = "2px solid #2563eb";
            e.target.style.boxShadow = "0 0 0 4px rgba(37,99,235,.15)";
            }}
            onBlur={(e) => {
            e.target.style.border = "1px solid #cbd5e1";
            e.target.style.boxShadow = "none";
             }}
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "25px",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              outline: "none",
              fontSize: "15px",
              boxSizing: "border-box",
             transition: "all .25s ease",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            onMouseEnter={(e) => {
  if (!loading) {
    e.target.style.background = "#1d4ed8";
    e.target.style.transform = "translateY(-2px)";
    e.target.style.boxShadow =
      "0 10px 20px rgba(37,99,235,.35)";
  }
}}

onMouseLeave={(e) => {
  if (!loading) {
    e.target.style.background = "#2563eb";
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "none";
  }
}}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "10px",
              background: "#2563eb",
              color: "#fff",
              fontSize: "17px",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
             transition: "all .25s ease",
            }}
          >
            {loading ? "Logging in..." : "🚀 Login"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "28px",
            color: "#64748b",
            fontSize: "15px",
          }}
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            style={{
              color: "#2563eb",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            Register
          </Link>
        </p>

        <hr
          style={{
            margin: "28px 0 18px",
            border: "none",
            borderTop: "1px solid #e2e8f0",
          }}
        />

        <p
          style={{
            textAlign: "center",
            fontSize: "13px",
            color: "#94a3b8",
            margin: 0,
          }}
        >
          AI Powered Travel Itinerary Generator
        </p>
      </div>
    </div>
  );
};

export default Login;