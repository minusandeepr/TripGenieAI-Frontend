import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) {
      alert("Select a file first");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("document", file);

      // Upload document
      const uploadRes = await api.post("/upload", formData);

      const travelDocumentId =
        uploadRes.data.travelDocument._id;

      // Generate itinerary
      const itineraryRes = await api.post("/itineraries", {
        travelDocumentId,
      });

      navigate(
        `/itinerary/${itineraryRes.data.itinerary._id}`
      );

    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "50px auto",
      }}
    >
      <h1>Upload Travel Document</h1>

      <input
        type="file"
        accept=".pdf,image/*"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      <button
        onClick={handleUpload}
        disabled={loading}
      >
        {loading
          ? "Generating..."
          : "Upload & Generate"}
      </button>
    </div>
  );
};

export default Upload;