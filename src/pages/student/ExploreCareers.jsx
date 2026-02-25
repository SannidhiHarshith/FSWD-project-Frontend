import { useState } from "react";

const ExploreCareers = () => {
  const [careers] = useState([
    {
      title: "Software Developer",
      description: "Designs and develops software applications.",
      salary: "8 - 15 LPA",
      skills: ["Programming", "Problem Solving", "Data Structures"],
    },
    {
      title: "Data Scientist",
      description: "Analyzes data to extract insights and predictions.",
      salary: "10 - 20 LPA",
      skills: ["Python", "Statistics", "Machine Learning"],
    },
    {
      title: "Teacher",
      description: "Educates and mentors students in various subjects.",
      salary: "4 - 8 LPA",
      skills: ["Communication", "Patience", "Subject Knowledge"],
    },
  ]);

  return (
    <div className="container">
      <h2 style={{ marginBottom: "30px" }}>Explore Careers</h2>

      <div className="dashboard-grid">
        {careers.map((career, index) => (
          <div className="card" key={index}>
            <h3>{career.title}</h3>
            <p style={{ margin: "10px 0" }}>{career.description}</p>
            <p><strong>Average Salary:</strong> {career.salary}</p>

            <div style={{ marginTop: "10px" }}>
              <strong>Skills Required:</strong>
              <ul>
                {career.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>

            <button className="button">View More</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreCareers;
