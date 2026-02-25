import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PersonalInfo = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    age: "",
    location: "",
    status: "",
    education: "",
    currentRole: "",
    skills: "",
    targetDomain: "",
    desiredRole: "",
    interests: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const ageNumber = parseInt(formData.age);

  // Required field validation
  if (
    !formData.age ||
    !formData.location ||
    !formData.status ||
    !formData.education ||
    !formData.targetDomain
  ) {
    setError("Please fill all required fields.");
    return;
  }

  // Age validation
  if (isNaN(ageNumber) || ageNumber <= 15|| ageNumber >=52 ) {
    setError("Age must be greater than 15.");
    return;
  }

  localStorage.setItem(
    "personalInfo",
    JSON.stringify(formData)
  );

  alert("Profile Completed Successfully!");

  navigate("/");
};

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px" }}>
        Complete Your Profile
      </h2>

      {error && (
        <p style={{ color: "red", marginBottom: "15px" }}>
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        {/* SECTION 1 */}
        <div className="card">
          <h3>The Essentials (Basic Profile)</h3>

          <label>Age *</label>
          <input
            type="number"
            name="age"
            min="16"
            max="52"
            placeholder="Enter your age"
            value={formData.age}
            onChange={handleChange}
          />

          <label>Location *</label>
          <input
            name="location"
            placeholder="Enter your city/state"
            value={formData.location}
            onChange={handleChange}
          />
        </div>

        {/* SECTION 2 */}
        <div className="card">
          <h3>Professional Identity</h3>

          <label>Current Status *</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="">Select Status</option>
            <option>Student</option>
            <option>Working Professional</option>
            <option>Job Seeker</option>
            <option>Freelancer</option>
          </select>

          <label>Highest Education *</label>
          <select
            name="education"
            value={formData.education}
            onChange={handleChange}
          >
            <option value="">Select Education</option>
            <option>High School</option>
            <option>Intermediate</option>
            <option>Bachelor's</option>
            <option>Master's</option>
            <option>Certification</option>
          </select>

          <label>Current Role</label>
          <input
            name="currentRole"
            placeholder="Eg: Student, Intern, Developer"
            value={formData.currentRole}
            onChange={handleChange}
          />

          <label>Key Skills</label>
          <input
            name="skills"
            placeholder="Eg: Python, SQL, Communication"
            value={formData.skills}
            onChange={handleChange}
          />
        </div>

        {/* SECTION 3 */}
        <div className="card">
          <h3>Career Aspirations</h3>

          <label>Target Domain *</label>
          <select
            name="targetDomain"
            value={formData.targetDomain}
            onChange={handleChange}
          >
            <option value="">Select Domain</option>
            <option>Software Development</option>
            <option>Data Science</option>
            <option>Healthcare</option>
            <option>Marketing</option>
            <option>Finance</option>
          </select>

          <label>Desired Role</label>
          <input
            name="desiredRole"
            placeholder="Eg: Frontend Developer"
            value={formData.desiredRole}
            onChange={handleChange}
          />

          <label>Interest Type</label>
          <select
            name="interests"
            value={formData.interests}
            onChange={handleChange}
          >
            <option value="">Select Interest</option>
            <option>Working with Data</option>
            <option>Working with People</option>
            <option>Building Things</option>
            <option>Creative Work</option>
          </select>
        </div>

        <button
          className="button"
          style={{ width: "100%", marginTop: "20px" }}
        >
          Save & Continue
        </button>
      </form>
    </div>
  );
};

export default PersonalInfo;