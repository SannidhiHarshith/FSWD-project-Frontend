import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const AssessmentsList = () => {
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState([]);

  useEffect(() => {
    const storedAssessments =
      JSON.parse(localStorage.getItem("assessments")) || [];

    setAssessments(storedAssessments);
  }, []);

  if (assessments.length === 0) {
    return (
      <div className="container">
        <div className="card">
          <h2>No Assessments Available</h2>
          <p>Please contact admin.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px" }}>
        Available Assessments
      </h2>

      {assessments.map((assessment) => (
        <div className="card" key={assessment.id}>
          <h3>{assessment.name}</h3>
          <p>
            Questions: {assessment.questions.length}
          </p>

          <button
            className="button"
            onClick={() =>
              navigate(`/assessment/${assessment.id}`)
            }
          >
            Start Test
          </button>
        </div>
      ))}
    </div>
  );
};

export default AssessmentsList;