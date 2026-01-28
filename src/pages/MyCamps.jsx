import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const MyCamps = () => {
  const [camps, setCamps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) {
      alert("Login required!");
      navigate("/login");
      return;
    }

    axios
      .get("http://127.0.0.1:8000/api/my-camps/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setCamps(res.data))
      .catch((err) => {
        console.error(err);
        alert("Failed to fetch your camps. Please try again.");
      });
  }, [navigate]);

  return (
    <div className="container mt-4">
      <h2>My Camps</h2>
      {camps.length === 0 ? (
        <p>You have not joined any camps yet.</p>
      ) : (
        <div className="list-group">
          {camps.map((camp) => (
            <div key={camp.id} className="list-group-item">
              <h5>{camp.name}</h5>
              <p>Mobile: {camp.mobile}</p>
              <p>Location: {camp.location}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCamps;
