import { useState, useEffect } from "react";

const ApproveRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("editRequests")) || [];
    setRequests(stored);
  }, []);

  const approveRequest = (id) => {
    const updatedRequests = requests.map((req) => {
      if (req.id === id) {
        // Update actual profile
        const personalInfo =
          JSON.parse(localStorage.getItem("personalInfo")) || {};

        personalInfo.age = req.age;
        personalInfo.location = req.location;

        const registeredUser =
          JSON.parse(localStorage.getItem("registeredUser")) || {};

        registeredUser.name = req.name;

        localStorage.setItem(
          "personalInfo",
          JSON.stringify(personalInfo)
        );

        localStorage.setItem(
          "registeredUser",
          JSON.stringify(registeredUser)
        );

        return { ...req, status: "approved" };
      }
      return req;
    });

    localStorage.setItem(
      "editRequests",
      JSON.stringify(updatedRequests)
    );

    setRequests(updatedRequests);
    alert("Request Approved!");
  };

  return (
    <div className="container">
      <h2>Pending Profile Edit Requests</h2>

      {requests.length === 0 ? (
        <p>No requests found.</p>
      ) : (
        requests
          .filter((r) => r.status === "pending")
          .map((req) => (
            <div className="card" key={req.id}>
              <p><strong>Name:</strong> {req.name}</p>
              <p><strong>Age:</strong> {req.age}</p>
              <p><strong>Location:</strong> {req.location}</p>

              <button
                className="button"
                onClick={() => approveRequest(req.id)}
              >
                Approve
              </button>
            </div>
          ))
      )}
    </div>
  );
};

export default ApproveRequests;