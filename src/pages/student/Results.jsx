import { useNavigate } from "react-router-dom";

const Results = () => {
  const navigate = useNavigate();

  const results =
    JSON.parse(localStorage.getItem("results")) || [];

  if (results.length === 0) {
    return (
      <div className="container">
        <div className="card">
          <h2>No Results Found</h2>
          <button
            className="button"
            onClick={() => navigate("/assessments")}
          >
            Take Assessment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px" }}>
        All Assessment Results
      </h2>

      {results.map((result, index) => {
        const maxScore = 25;
        const percentage = Math.round(
          (result.score / maxScore) * 100
        );

        let personality = "";
        let badgeColor = "";

        if (result.score >= 20) {
          personality = "Analytical & Technical";
          badgeColor = "#2563eb";
        } else if (result.score >= 15) {
          personality = "Creative & Innovative";
          badgeColor = "#9333ea";
        } else {
          personality = "People-Oriented";
          badgeColor = "#16a34a";
        }

        return (
          <div className="card" key={index}>
            <h3>Assessment ID: {result.assessmentId}</h3>

            <div
              style={{
                background: badgeColor,
                color: "white",
                padding: "6px 12px",
                borderRadius: "6px",
                display: "inline-block",
                marginTop: "10px",
              }}
            >
              {personality}
            </div>

            <p style={{ marginTop: "10px" }}>
              <strong>Score:</strong> {result.score} / {maxScore}
            </p>

            <p>
              <strong>Performance:</strong> {percentage}%
            </p>

            <p>
              <strong>Date:</strong> {result.date}
            </p>

            <button
              className="button"
              style={{ marginTop: "10px" }}
              onClick={() => navigate("/assessments")}
            >
              Reattempt
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Results;