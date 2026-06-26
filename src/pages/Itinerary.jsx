import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

const Itinerary = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItinerary = async () => {
      try {
        const res = await api.get(`/itineraries/${id}`);
        setTrip(res.data.itinerary);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchItinerary();
  }, [id]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h2>Loading itinerary...</h2>
      </div>
    );
  }

  if (!trip) {
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h2>Itinerary not found.</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#f5f7fb",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
          background: "#fff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "10px 18px",
            border: "none",
            borderRadius: "8px",
            background: "#2563eb",
            color: "#fff",
            cursor: "pointer",
            marginBottom: "30px",
          }}
        >
          ← Back
        </button>

        <h1
          style={{
            textAlign: "center",
            fontSize: "2.4rem",
            fontWeight: "700",
            lineHeight: "1.4",
            marginBottom: "15px",
          }}
        >
          {trip.title}
        </h1>

        <h2
          style={{
            textAlign: "center",
            color: "#2563eb",
            marginBottom: "20px",
          }}
        >
          ✈️ Destination: {trip.destination}
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#555",
            fontSize: "17px",
            lineHeight: "1.8",
            marginBottom: "35px",
          }}
        >
          {trip.itinerary.summary}
        </p>

        <hr />

        {trip.itinerary.days.map((day) => (
          <div key={day.day} style={{ marginTop: "40px" }}>
            <h2
              style={{
                textAlign: "center",
                color: "#1d4ed8",
                marginBottom: "25px",
              }}
            >
              📅 Day {day.day}
            </h2>

            {day.activities.map((activity, index) => (
              <div
                key={index}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  padding: "22px",
                  marginBottom: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}
              >
                <h3
                  style={{
                    color: "#2563eb",
                    marginBottom: "15px",
                  }}
                >
                  🕒 {activity.time}
                </h3>

                <p
                  style={{
                    fontSize: "17px",
                    marginBottom: "10px",
                    lineHeight: "1.6",
                  }}
                >
                  <strong>🚕 Activity:</strong> {activity.activity}
                </p>

                <p
                  style={{
                    fontSize: "16px",
                    color: "#555",
                  }}
                >
                  <strong>📍 Location:</strong> {activity.location}
                </p>
              </div>
            ))}
          </div>
        ))}

        <hr style={{ margin: "45px 0" }} />

        <h2
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#1d4ed8",
          }}
        >
          ✈️ Travel Tips
        </h2>

        <div
          style={{
            background: "#f8fafc",
            border: "1px solid #dbeafe",
            borderRadius: "12px",
            padding: "25px",
          }}
        >
          <ul
            style={{
              lineHeight: "2",
              fontSize: "17px",
              paddingLeft: "20px",
            }}
          >
            {trip.itinerary.tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Itinerary;