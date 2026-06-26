import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

const SharedTrip = () => {
  const { shareId } = useParams();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await api.get(`/itineraries/share/${shareId}`);
        setTrip(res.data.itinerary);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrip();
  }, [shareId]);

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  if (!trip) return <h2 style={{ textAlign: "center" }}>Trip not found</h2>;

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1>{trip.title}</h1>

      <h3>📍 {trip.destination}</h3>

      <p>{trip.itinerary.summary}</p>

      <hr />

      {trip.itinerary.days.map((day) => (
        <div key={day.day}>
          <h2>Day {day.day}</h2>

          {day.activities.map((activity, i) => (
            <div
              key={i}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px",
              }}
            >
              <h3>{activity.time}</h3>

              <p>{activity.activity}</p>

              <p>📍 {activity.location}</p>
            </div>
          ))}
        </div>
      ))}

      <hr />

      <h2>Travel Tips</h2>

      <ul>
        {trip.itinerary.tips.map((tip, i) => (
          <li key={i}>{tip}</li>
        ))}
      </ul>
    </div>
  );
};

export default SharedTrip;