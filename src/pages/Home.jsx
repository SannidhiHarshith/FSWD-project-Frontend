import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="container">

      {/* Hero Section */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <h1 style={{ fontSize: "40px", marginBottom: "15px" }}>
          Discover Your Ideal Career Path
        </h1>

        <p style={{ fontSize: "18px", color: "#64748b" }}>
          Take personality-based assessments and explore the best career options tailored for you.
        </p>

        <button
          className="button"
          style={{ marginTop: "25px" }}
          onClick={() => navigate("/assessment")}
        >
          Get Started
        </button>
      </div>

      {/* Features Section */}
      <div className="dashboard-grid">

        <div className="card">
          <h3>🧠 Smart Assessment</h3>
          <p>
            Answer scientifically designed questions to discover your personality traits.
          </p>
        </div>

        <div className="card">
          <h3>📊 Instant Results</h3>
          <p>
            Get immediate analysis and personalized career recommendations.
          </p>
        </div>

        <div className="card">
          <h3>🎯 Career Guidance</h3>
          <p>
            Explore detailed career paths, required skills, and salary insights.
          </p>
        </div>

      </div>

      {/* Call to Action */}
      <div
        style={{
          marginTop: "60px",
          textAlign: "center",
          padding: "40px",
          background: "#1e293b",
          color: "white",
          borderRadius: "12px",
        }}
      >
        <h2>Ready to Find Your Future?</h2>
        <button
          className="button"
          style={{ marginTop: "20px" }}
          onClick={() => navigate("/register")}
        >
          Create Account
        </button>
      </div>

    </div>
  );
};

export default Home;
