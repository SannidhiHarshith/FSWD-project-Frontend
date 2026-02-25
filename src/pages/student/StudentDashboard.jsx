import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const lastScore = localStorage.getItem("score");

  return (
    <div className="container">
      <h2 style={{ marginBottom: "10px" }}>
        Welcome, {user?.email}
      </h2>

      <p style={{ marginBottom: "30px", color: "#64748b" }}>
        Track your assessments and explore your ideal career path.
      </p>

      {/* Quick Stats Section */}
      <div className="dashboard-grid">

        <div className="card">
          <h3>Latest Score</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {lastScore ? `${lastScore} / 25` : "No Test Taken"}
          </p>
        </div>

        <div className="card">
          <h3>Total Assessments</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {lastScore ? "1" : "0"}
          </p>
        </div>

      </div>

      {/* Action Cards */}
      <div className="dashboard-grid" style={{ marginTop: "30px" }}>

        <div className="card">
          <h3>Take Assessment</h3>
          <p>Discover your personality and best career path.</p>
          <button
            className="button"
            onClick={() => navigate("/assessment")}
          >
            Start Test
          </button>
        </div>

        <div className="card">
          <h3>View Results</h3>
          <p>See your previous assessment results.</p>
          <button
            className="button"
            onClick={() => navigate("/results")}
          >
            View Results
          </button>
        </div>

        <div className="card">
          <h3>Explore Careers</h3>
          <p>Browse career options and requirements.</p>
          <button
            className="button"
            onClick={() => navigate("/careers")}
          >
            Explore
          </button>
        </div>

      </div>
    </div>
  );
};

export default StudentDashboard;
