import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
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

    // Validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("All fields are required.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Save registered user (frontend demo)
    localStorage.setItem(
      "registeredUser",
      JSON.stringify(formData)
    );

    alert("Registered Successfully!");

    // Redirect based on role
    if (formData.role === "student") {
      navigate("/personal-info");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="container">
      <div
        className="card"
        style={{ maxWidth: "450px", margin: "auto" }}
      >
        <h2 style={{ marginBottom: "20px" }}>
          Register
        </h2>

        {error && (
          <p
            style={{
              color: "red",
              marginBottom: "10px",
            }}
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
          />

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          <label>Register As</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          <button
            className="button"
            type="submit"
            style={{ width: "100%", marginTop: "15px" }}
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;