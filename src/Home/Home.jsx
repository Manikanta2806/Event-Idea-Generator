import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import bgImage from "../assets/bg1.jpeg"; 
import "./Home.css";

function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = async() => {
    if (query.trim() === "") return;
    try {
      // ✅ Send POST request to backend
      const response = await axios.post("https://14cf4b5544d2.ngrok-free.app/generate", {
        prompt: query,
      });
      console.log(query);

      // ✅ Navigate to result page with backend response
      navigate("/result", { state: { query, result: response.data.result } });
    } catch (error) {
      console.error("Error fetching event details:", error);
      navigate("/result", { state: { query, result: "Error fetching data." } });
    }
  };

  return (
    <div className="app" style={{ backgroundImage: `url(${bgImage})` }}>
      {/* Title */}
      <h1 className="title">🧠Event Idea Generator🧠</h1>

      {/* Input field */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter your event..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>
          <FaSearch size={20} />
        </button>
      </div>
    </div>
  );
}

export default Home;
