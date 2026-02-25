import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">CareerGuide</h2>

      <div className="nav-links">
        {!user && <Link to="/">Home</Link>}

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {user && user.role === "student" && (
          <>
            <Link to="/student">Dashboard</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/assessments">Assessments</Link>
            <Link to="/results">Results</Link>
            <Link to="/careers">Careers</Link>
          </>
        )}

        {user && user.role === "admin" && (
          <>
            <Link to="/admin">Admin Panel</Link>
            <Link to="/manage-assessments">Create Assessment</Link>
            <Link to="/manage-careers">Manage Careers</Link>
            <Link to="/approve-requests">Approve Requests</Link>
          </>
        )}

        {user && (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;