import { useState, useEffect } from "react";

const StudentProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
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

  useEffect(() => {
    const registeredUser =
      JSON.parse(localStorage.getItem("registeredUser")) || {};

    const personalInfo =
      JSON.parse(localStorage.getItem("personalInfo")) || {};

    setProfile({
      ...registeredUser,
      ...personalInfo,
    });
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

const handleSave = () => {
  const ageNumber = parseInt(profile.age);

  if (!profile.name || !profile.email) {
    setError("Name and Email are required.");
    return;
  }

  if (isNaN(ageNumber) || ageNumber <= 15) {
    setError("Age must be greater than 15.");
    return;
  }

  // Create edit request
  const pendingRequests =
    JSON.parse(localStorage.getItem("editRequests")) || [];

  pendingRequests.push({
    id: Date.now(),
    name: profile.name,
    age: profile.age,
    location: profile.location,
    status: "pending",
  });

  localStorage.setItem(
    "editRequests",
    JSON.stringify(pendingRequests)
  );

  setIsEditing(false);
  alert("Edit request sent to Admin for approval!");
};

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px" }}>
        My Profile
      </h2>

      {error && (
        <p style={{ color: "red", marginBottom: "15px" }}>
          {error}
        </p>
      )}

      <div className="card">
        <label>Full Name</label>
        <input
          name="name"
          value={profile.name}
          onChange={handleChange}
          disabled={!isEditing}
        />

        <label>Email</label>
        <input
          name="email"
          value={profile.email}
          onChange={handleChange}
          disabled={!isEditing}
        />

        <label>Age</label>
        <input
          type="number"
          name="age"
          value={profile.age}
          onChange={handleChange}
          disabled={!isEditing}
        />

        <label>Location</label>
        <input
          name="location"
          value={profile.location}
          onChange={handleChange}
          disabled={!isEditing}
        />

        <label>Current Status</label>
        <input
          name="status"
          value={profile.status}
          onChange={handleChange}
          disabled 
        />

        <label>Education</label>
        <input
          name="education"
          value={profile.education}
          onChange={handleChange}
          disabled 
        />

        <label>Current Role</label>
        <input
          name="currentRole"
          value={profile.currentRole}
          onChange={handleChange}
          disabled={!isEditing}
        />

        <label>Skills</label>
        <input
          name="skills"
          value={profile.skills}
          onChange={handleChange}
          disabled 
        />

        <label>Target Domain</label>
        <input
          name="targetDomain"
          value={profile.targetDomain}
          onChange={handleChange}
          disabled 
        />

        <label>Desired Role</label>
        <input
          name="desiredRole"
          value={profile.desiredRole}
          onChange={handleChange}
          disabled 
        />

        <label>Interests</label>
        <input
          name="interests"
          value={profile.interests}
          onChange={handleChange}
          disabled 
        />

        {!isEditing ? (
          <button
            className="button"
            style={{ marginTop: "20px" }}
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </button>
        ) : (
          <button
            className="button"
            style={{ marginTop: "20px" }}
            onClick={handleSave}
          >
            Save Changes
          </button>
        )}
      </div>
    </div>
  );
};

export default StudentProfile;