import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";

const MyTrips = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const res = await api.get("/itineraries");
      console.log("Trips:", res.data.itineraries);
      setTrips(res.data.itineraries);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load trips.");
    } finally {
      setLoading(false);
    }
  };

  const deleteTrip = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this itinerary?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/itineraries/${id}`);

      setTrips((prev) => prev.filter((trip) => trip._id !== id));

      toast.success("Itinerary deleted successfully.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete itinerary.");
    }
  };

 const handleShare = async (shareId) => {
  const url = `${window.location.origin}/shared/${shareId}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "TripGenie AI",
        text: "Check out my travel itinerary!",
        url,
      });
      return;
    } catch (err) {
      console.log(err);
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    toast.success("Share link copied!");
  } catch (err) {
    toast.error("Failed to copy link.");
  }
};

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <h2>Loading your trips...</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        🌍 My Trips
      </h1>

      {trips.length === 0 ? (
        <h3 style={{ textAlign: "center" }}>
          No itineraries found.
        </h3>
      ) : (
        trips.map((trip) => (
          <div
            key={trip._id}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 3px 10px rgba(0,0,0,.08)",
              marginBottom: "25px",
            }}
          >
            <h2>{trip.title}</h2>

            <p>
              <strong>Destination:</strong> {trip.destination}
            </p>

            <p>
              <strong>Created:</strong>{" "}
              {new Date(trip.createdAt).toLocaleDateString()}
            </p>

            <p>
              <strong>Share ID:</strong>{" "}
              {trip.shareId || "No Share ID"}
            </p>

            <div
              style={{
                marginTop: "20px",
                display: "flex",
                gap: "15px",
                flexWrap: "wrap",
              }}
            >
              <Link to={`/itinerary/${trip._id}`}>
                <button
                  style={{
                    padding: "10px 18px",
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  👁 View
                </button>
              </Link>

              <button
                onClick={() => handleShare(trip.shareId)}
                style={{
                  padding: "10px 18px",
                  background: "#10b981",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                🔗 Share
              </button>

              <button
                onClick={() => deleteTrip(trip._id)}
                style={{
                  padding: "10px 18px",
                  background: "#dc2626",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyTrips;