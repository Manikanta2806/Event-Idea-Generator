import { useLocation, useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import bgImage from "../assets/bg2.jpeg";
import "./Home.css";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Read query and result from Home.jsx navigation
  const query = location.state?.query || "Unknown Event";
  const result = location.state?.result || "No details available.";

  // ✅ If backend sends JSON, format it as markdown code block
  const markdownResponse =
    typeof result === "object" ? "```json\n" + JSON.stringify(result, null, 2) + "\n```" : result;

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        padding: "1rem",
      }}
    >
      <h1 className="title">Event Details</h1>

      <div
        className="result"
        style={{
          textAlign: "left",
          background: "white",
          padding: "1rem",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          overflowX: "auto",
        }}
      >
        <strong>Query:</strong> {query}
        <br />
        <br />
        <strong>Response:</strong>
        <div style={{ marginTop: "1rem" }}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {markdownResponse}
          </ReactMarkdown>
        </div>
      </div>

      <button
        style={{
          marginTop: "1rem",
          padding: "0.7rem 1.5rem",
          borderRadius: "8px",
          border: "none",
          background: "#020202ff",
          color: "white",
          fontSize: "1.2rem",
          fontWeight: "bold",
          cursor: "pointer",
        }}
        onClick={() => navigate("/")}
      >
        🔙 Back
      </button>
    </div>
  );
}

export default Result;
