import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] =useState(false);
  const [showPassword, setShowPassword] = useState(false);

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

      const { data } = await api.post("/auth/register", formData);

      login(data.user, data.token);

      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "15px",
    marginBottom: "18px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    outline: "none",
    fontSize: "15px",
    boxSizing: "border-box",
    transition: ".25s",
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
            }}
          >
            ✈️
          </div>

          <h2
            style={{
              color: "#2563eb",
              marginBottom: "8px",
            }}
          >
            TripGenie AI
          </h2>

          <h1
            style={{
              fontSize: "32px",
              marginBottom: "10px",
            }}
          >
            Create Account ✨
          </h1>

          <p
            style={{
              color: "#64748b",
            }}
          >
            Join TripGenie AI and start planning smarter trips
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            autoFocus
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={inputStyle}
            onFocus={(e) =>
              (e.target.style.border = "2px solid #2563eb")
            }
            onBlur={(e) =>
              (e.target.style.border = "1px solid #cbd5e1")
            }
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
            onFocus={(e) =>
              (e.target.style.border = "2px solid #2563eb")
            }
            onBlur={(e) =>
              (e.target.style.border = "1px solid #cbd5e1")
            }
          />

          <div
            style={{
              position: "relative",
              marginBottom: "18px",
            }}
          >
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                ...inputStyle,
                marginBottom: 0,
              }}
              onFocus={(e) =>
                (e.target.style.border = "2px solid #2563eb")
              }
              onBlur={(e) =>
                (e.target.style.border = "1px solid #cbd5e1")
              }
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              style={{
                position: "absolute",
                right: "12px",
                top: "52%",
                transform: "translateY(-50%)",
                paddingTop: "2px",
                border: "none",
                background: "transparent",
                color: "#2563eb",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
  type="submit"
  disabled={loading}
  onMouseEnter={(e) => {
    if (!loading) {
      e.target.style.background = "#1d4ed8";
      e.target.style.transform = "translateY(-2px)";
    }
  }}
  onMouseLeave={(e) => {
    if (!loading) {
      e.target.style.background = "#2563eb";
      e.target.style.transform = "translateY(0)";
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
  {loading ? "Creating Account..." : "✨ Create Account"}
</button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "25px",
            color: "#64748b",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#2563eb",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            Login
          </Link>
        </p>

        <hr
          style={{
            margin: "28px 0",
            border: "none",
            borderTop: "1px solid #e2e8f0",
          }}
        />

        <p
          style={{
            textAlign: "center",
            fontSize: "13px",
            color: "#94a3b8",
          }}
        >
          AI Powered Travel Itinerary Generator • Version 1.0
        </p>
      </div>
    </div>
  );
};

export default Register;