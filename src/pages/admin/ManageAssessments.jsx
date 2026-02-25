import { useState } from "react";

const ManageAssessments = () => {
  const [assessmentName, setAssessmentName] = useState("");
  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");

  const [allAssessments, setAllAssessments] = useState(
    JSON.parse(localStorage.getItem("assessments")) || []
  );

  const addQuestion = () => {
    if (newQuestion.trim() === "") return;

    setQuestions([...questions, newQuestion]);
    setNewQuestion("");
  };

  const deleteQuestion = (index) => {
    const updated = questions.filter((_, i) => i !== index);
    setQuestions(updated);
  };

  const createAssessment = () => {
    if (assessmentName.trim() === "") {
      alert("Please enter assessment name.");
      return;
    }

    if (questions.length === 0) {
      alert("Add at least one question.");
      return;
    }

    const newAssessment = {
      id: Date.now(),
      name: assessmentName,
      questions: questions,
    };

    const updatedAssessments = [...allAssessments, newAssessment];

    localStorage.setItem(
      "assessments",
      JSON.stringify(updatedAssessments)
    );

    setAllAssessments(updatedAssessments);

    // Reset form
    setAssessmentName("");
    setQuestions([]);
    setNewQuestion("");

    alert("Assessment Created Successfully!");
  };

  const deleteAssessment = (id) => {
    const updated = allAssessments.filter(
      (a) => a.id !== id
    );
    localStorage.setItem(
      "assessments",
      JSON.stringify(updated)
    );
    setAllAssessments(updated);
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px" }}>
        Create Assessment
      </h2>

      {/* Create Assessment Card */}
      <div className="card">
        <input
          type="text"
          placeholder="Assessment Name"
          value={assessmentName}
          onChange={(e) =>
            setAssessmentName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Add Question"
          value={newQuestion}
          onChange={(e) =>
            setNewQuestion(e.target.value)
          }
        />

        <button
          className="button"
          onClick={addQuestion}
        >
          Add Question
        </button>

        {questions.length > 0 && (
          <ul style={{ marginTop: "15px" }}>
            {questions.map((q, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  marginBottom: "8px",
                }}
              >
                {q}
                <button
                  onClick={() =>
                    deleteQuestion(index)
                  }
                  style={{
                    background: "#ef4444",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}

        <button
          className="button"
          style={{ marginTop: "15px" }}
          onClick={createAssessment}
        >
          Create Assessment
        </button>
      </div>

      {/* Existing Assessments */}
      <div className="card">
        <h3>Existing Assessments</h3>

        {allAssessments.length === 0 ? (
          <p>No assessments created yet.</p>
        ) : (
          allAssessments.map((assessment) => (
            <div
              key={assessment.id}
              style={{
                marginBottom: "15px",
                borderBottom:
                  "1px solid #ddd",
                paddingBottom: "10px",
              }}
            >
              <strong>{assessment.name}</strong>
              <p>
                Questions:{" "}
                {assessment.questions.length}
              </p>

              <button
                onClick={() =>
                  deleteAssessment(
                    assessment.id
                  )
                }
                style={{
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Delete Assessment
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageAssessments;