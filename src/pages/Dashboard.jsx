import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    totalTrips: 0,
    lastDestination: "--",
    recentTrip: null,
  });

  useEffect(() => {
    loadTrips();
  }, []);

  async function loadTrips() {
    try {
      const res = await api.get("/itineraries");
      const trips = res.data.itineraries || [];

      setStats({
        totalTrips: trips.length,
        lastDestination: trips.length ? trips[0].destination : "--",
        recentTrip: trips.length ? trips[0] : null,
      });
    } catch (e) {
      console.log(e);
    }
  }

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

  return (
    <div style={{background:"#f8fafc",minHeight:"100vh",padding:"40px 0"}}>
      <div style={{maxWidth:1350,width:"95%",margin:"0 auto"}}>

        <div style={{
          background:"linear-gradient(135deg,#2563eb,#1d4ed8)",
          color:"#fff",
          borderRadius:24,
          padding:"60px 35px",
          textAlign:"center",
          boxShadow:"0 15px 35px rgba(37,99,235,.25)"
        }}>
          <div style={{opacity:.9,fontSize:18}}>{greeting} 👋</div>

          <h1 style={{fontSize:"3rem",margin:"15px 0"}}>
            {user?.name}
          </h1>

          <p style={{fontSize:20,marginBottom:35}}>
            Ready to plan your next adventure with AI?
          </p>

          <Link to="/upload">
            <button style={{
              padding:"15px 35px",
              border:"none",
              borderRadius:12,
              background:"#fff",
              color:"#2563eb",
              fontWeight:700,
              cursor:"pointer"
            }}>
              📄 Upload Travel Document
            </button>
          </Link>
        </div>

        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
          gap:20,
          marginTop:40
        }}>
          <Card icon="🧳" title="Total Trips" value={stats.totalTrips} color="#2563eb"/>
          <Card icon="🌍" title="Last Destination" value={stats.lastDestination} color="#2563eb"/>
          <Card icon="🤖" title="AI Planner" value="Ready" color="#16a34a"/>
          <Card icon="📄" title="Documents" value={stats.totalTrips} color="#9333ea"/>
        </div>

        <h2 style={{marginTop:60}}>⚡ Quick Actions</h2>

        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",
          gap:20
        }}>
          <Action icon="📄" title="Upload Ticket" desc="Generate itinerary" link="/upload"/>
          <Action icon="🧳" title="My Trips" desc="Manage itineraries" link="/my-trips"/>
          <Action icon="🔗" title="Shared Trips" desc="View shared trips" link="/my-trips"/>
          <Action icon="🤖" title="AI Planner" desc="Smart travel planning" link="/upload"/>
        </div>

        <h2 style={{marginTop:60}}>🕒 Recent Trip</h2>

        {stats.recentTrip ? (
          <div style={{
            background:"#fff",
            borderRadius:18,
            padding:30,
            boxShadow:"0 8px 20px rgba(0,0,0,.08)"
          }}>
            <h2>{stats.recentTrip.title}</h2>

            <p><b>📍 Destination:</b> {stats.recentTrip.destination}</p>

            <p><b>📅 Created:</b> {new Date(stats.recentTrip.createdAt).toLocaleDateString()}</p>

            <Link to={`/itinerary/${stats.recentTrip._id}`}>
              <button style={{
                marginTop:15,
                padding:"12px 24px",
                background:"#2563eb",
                color:"#fff",
                border:"none",
                borderRadius:10,
                cursor:"pointer"
              }}>
                View Itinerary →
              </button>
            </Link>
          </div>
        ) : (
          <div style={{
            background:"#fff",
            borderRadius:18,
            padding:40,
            textAlign:"center",
            boxShadow:"0 8px 20px rgba(0,0,0,.08)"
          }}>
            <div style={{fontSize:60}}>✈️</div>
            <h3>No Trips Yet</h3>
            <p>Create your first AI itinerary.</p>

            <Link to="/upload">
              <button style={{
                marginTop:20,
                padding:"12px 24px",
                border:"none",
                borderRadius:10,
                background:"#2563eb",
                color:"#fff",
                cursor:"pointer"
              }}>
                Upload Ticket
              </button>
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

function Card({icon,title,value,color}){
  return(
    <div style={{
      background:"#fff",
      borderRadius:18,
      padding:30,
      textAlign:"center",
      boxShadow:"0 8px 20px rgba(0,0,0,.08)"
    }}>
      <div style={{fontSize:52}}>{icon}</div>
      <h3>{title}</h3>
      <h2 style={{color,wordBreak:"break-word"}}>{value}</h2>
    </div>
  );
}

function Action({icon,title,desc,link}){
  return(
    <Link to={link} style={{textDecoration:"none",color:"inherit"}}>
      <div style={{
        background:"#fff",
        borderRadius:18,
        padding:30,
        textAlign:"center",
        boxShadow:"0 8px 20px rgba(0,0,0,.08)"
      }}>
        <div style={{fontSize:52}}>{icon}</div>
        <h3>{title}</h3>
        <p style={{color:"#64748b"}}>{desc}</p>
      </div>
    </Link>
  );
}
