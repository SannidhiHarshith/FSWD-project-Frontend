import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const options = [
  { label: "Strongly Agree", value: 5 },
  { label: "Agree", value: 4 },
  { label: "Neutral", value: 3 },
  { label: "Disagree", value: 2 },
  { label: "Strongly Disagree", value: 1 },
];

const Assessment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const storedAssessments =
      JSON.parse(localStorage.getItem("assessments")) || [];

    const selectedAssessment = storedAssessments.find(
      (a) => a.id.toString() === id
    );

    if (selectedAssessment) {
      setQuestions(selectedAssessment.questions);
      setAnswers(
        Array(selectedAssessment.questions.length).fill(null)
      );
    }
  }, [id]);

  if (questions.length === 0) {
    return (
      <div className="container">
        <div className="card">
          <h2>Assessment Not Found</h2>
        </div>
      </div>
    );
  }

  const handleOptionClick = (value) => {
    const updated = [...answers];
    updated[currentQuestion] = value;
    setAnswers(updated);
  };

  const nextQuestion = () => {
    if (answers[currentQuestion] === null) {
      alert("Please select an option.");
      return;
    }
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const submitTest = () => {
    if (answers.includes(null)) {
      alert("Please answer all questions.");
      return;
    }

    const totalScore = answers.reduce((a, b) => a + b, 0);

    const previousResults =
      JSON.parse(localStorage.getItem("results")) || [];

    previousResults.push({
      assessmentId: id,
      score: totalScore,
      date: new Date().toLocaleDateString(),
    });

    localStorage.setItem(
      "results",
      JSON.stringify(previousResults)
    );

    navigate("/results");
  };

  const progressPercent =
    ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="container">
      <div className="card">
        <h2>Assessment</h2>

        <div className="progress">
          <div
            className="progress-bar"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <h3>
          Question {currentQuestion + 1} of{" "}
          {questions.length}
        </h3>

        <p style={{ margin: "15px 0" }}>
          {questions[currentQuestion]}
        </p>

        {options.map((option, index) => (
          <div
            key={index}
            className={`option ${
              answers[currentQuestion] === option.value
                ? "selected"
                : ""
            }`}
            onClick={() =>
              handleOptionClick(option.value)
            }
          >
            {option.label}
          </div>
        ))}

        <div style={{ marginTop: "20px" }}>
          <button
            className="button"
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
          >
            Previous
          </button>

          {currentQuestion <
          questions.length - 1 ? (
            <button
              className="button"
              onClick={nextQuestion}
            >
              Next
            </button>
          ) : (
            <button
              className="button"
              onClick={submitTest}
            >
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Assessment;