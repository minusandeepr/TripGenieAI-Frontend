import { Routes, Route } from "react-router-dom";

import Layout from "./layouts/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import MyTrips from "./pages/MyTrips";
import Itinerary from "./pages/Itinerary";
import SharedTrip from "./pages/SharedTrip";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>

      {/* Public Routes */}

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/shared/:shareId" element={<SharedTrip />} />


      {/* Protected Routes */}

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />

        <Route path="/upload" element={<Upload />} />

        <Route path="/my-trips" element={ <ProtectedRoute><MyTrips /></ProtectedRoute>} />

        <Route path="/itinerary/:id" element={<Itinerary />} />
      </Route>


      {/* 404 */}

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;