import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PersonalInfo from "./pages/PersonalInfo";

import StudentDashboard from "./pages/student/StudentDashboard";
import StudentProfile from "./pages/student/StudentProfile";
import AssessmentsList from "./pages/student/AssessmentsList";
import Assessment from "./pages/student/Assessment";
import Results from "./pages/student/Results";
import ExploreCareers from "./pages/student/ExploreCareers";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageAssessments from "./pages/admin/ManageAssessments";
import ManageCareers from "./pages/admin/ManageCareers";
import ApproveRequests from "./pages/admin/ApproveRequests";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student Routes */}
        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
  path="/profile"
  element={
    <ProtectedRoute role="student">
      <StudentProfile />
    </ProtectedRoute>
  }
/>

        <Route
          path="/assessments"
          element={
            <ProtectedRoute role="student">
              <AssessmentsList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/assessment/:id"
          element={
            <ProtectedRoute role="student">
              <Assessment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/results"
          element={
            <ProtectedRoute role="student">
              <Results />
            </ProtectedRoute>
          }
        />

        <Route
          path="/careers"
          element={
            <ProtectedRoute role="student">
              <ExploreCareers />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
         path="/personal-info" 
         element={
         <PersonalInfo />
         } 
         />

        <Route
          path="/manage-assessments"
          element={
            <ProtectedRoute role="admin">
              <ManageAssessments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage-careers"
          element={
            <ProtectedRoute role="admin">
              <ManageCareers />
            </ProtectedRoute>
          }
        />

        <Route
  path="/approve-requests"
  element={
    <ProtectedRoute role="admin">
      <ApproveRequests />
    </ProtectedRoute>
  }
/>

        <Route
          path="*"
          element={
            <div className="container">
              <h2>404 - Page Not Found</h2>
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default App;