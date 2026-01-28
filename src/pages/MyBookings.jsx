import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access");
    const username = localStorage.getItem("username"); // check login state

    // If user not logged in → redirect to login
    if (!token || !username) {
      navigate("/login");
      return;
    }

    // Fetch bookings
    axios
      .get("http://127.0.0.1:8000/api/my-bookings/", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setBookings(res.data))
      .catch((err) => {
        console.error(err);
        if (err.response && err.response.status === 401) {
          // Token expired → logout
          localStorage.removeItem("access");
          localStorage.removeItem("refresh");
          localStorage.removeItem("username");
          navigate("/login");
        } else {
          setError("Failed to load bookings");
        }
      });
  }, [navigate]);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!bookings.length) return <p>No bookings found.</p>;

  return (
    <div className="container my-4">
      <h3>My Bookings</h3>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Package</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Guests</th>
            <th>WhatsApp</th>
            <th>Status</th>
            <th>Booked On</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.package_title}</td>
              <td>{b.check_in}</td>
              <td>{b.check_out}</td>
              <td>{b.guests}</td>
              <td>{b.whatsapp_number}</td>
              <td
                className={
                  b.status === "approved"
                    ? "text-success"
                    : b.status === "rejected"
                    ? "text-danger"
                    : "text-warning"
                }
              >
                {b.status}
              </td>
              <td>{new Date(b.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyBookings;
