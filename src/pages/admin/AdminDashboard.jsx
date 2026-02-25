import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2 style={{ marginBottom: "30px" }}>Admin Dashboard</h2>

      <div className="dashboard-grid">

        <div className="card">
          <h3>Total Users</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>120</p>
        </div>

        <div className="card">
          <h3>Total Assessments</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>5</p>
        </div>

        <div className="card">
          <h3>Manage Assessments</h3>
          <p>Add, edit, or delete assessment questions.</p>
          <button
            className="button"
            onClick={() => navigate("/manage-assessments")}
          >
            Go
          </button>
        </div>

        <div className="card">
          <h3>Manage Careers</h3>
          <p>Add, edit, or delete career options.</p>
          <button
            className="button"
            onClick={() => navigate("/manage-careers")}
          >
            Go
          </button>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
