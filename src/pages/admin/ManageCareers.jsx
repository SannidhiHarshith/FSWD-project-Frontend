import { useState } from "react";

const ManageCareers = () => {
  const [careers, setCareers] = useState([
    {
      title: "Software Developer",
      description: "Develops and maintains software applications.",
      salary: "8-15 LPA",
    },
    {
      title: "Data Scientist",
      description: "Analyzes data to extract insights.",
      salary: "10-20 LPA",
    },
  ]);

  const [newCareer, setNewCareer] = useState({
    title: "",
    description: "",
    salary: "",
  });

  const handleChange = (e) => {
    setNewCareer({
      ...newCareer,
      [e.target.name]: e.target.value,
    });
  };

  const addCareer = () => {
    if (
      newCareer.title.trim() === "" ||
      newCareer.description.trim() === "" ||
      newCareer.salary.trim() === ""
    )
      return;

    setCareers([...careers, newCareer]);
    setNewCareer({ title: "", description: "", salary: "" });
  };

  const deleteCareer = (index) => {
    const updated = careers.filter((_, i) => i !== index);
    setCareers(updated);
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px" }}>Manage Careers</h2>

      {/* Add Career */}
      <div className="card">
        <h3>Add New Career</h3>

        <input
          type="text"
          name="title"
          placeholder="Career Title"
          value={newCareer.title}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginTop: "10px" }}
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={newCareer.description}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginTop: "10px" }}
        />

        <input
          type="text"
          name="salary"
          placeholder="Average Salary"
          value={newCareer.salary}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginTop: "10px" }}
        />

        <button className="button" onClick={addCareer}>
          Add Career
        </button>
      </div>

      {/* Career List */}
      <div className="card">
        <h3>Existing Careers</h3>

        {careers.length === 0 ? (
          <p>No careers added yet.</p>
        ) : (
          <ul style={{ marginTop: "15px" }}>
            {careers.map((career, index) => (
              <li
                key={index}
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  borderBottom: "1px solid #ddd",
                }}
              >
                <strong>{career.title}</strong>
                <p>{career.description}</p>
                <p>Salary: {career.salary}</p>

                <button
                  onClick={() => deleteCareer(index)}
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
      </div>
    </div>
  );
};

export default ManageCareers;
