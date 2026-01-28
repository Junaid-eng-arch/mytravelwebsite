import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const RoomDetail = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [form, setForm] = useState({
    check_in: "",
    check_out: "",
    guests: 1,
    whatsapp_number: ""
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoom();
  }, [id]);

  const fetchRoom = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/rooms/${id}/`);
      setRoom(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("access_token"); // JWT token
      const res = await axios.post(
        "http://127.0.0.1:8000/api/hotel-bookings/",
        {
          room: id,
          ...form
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      alert("Booking successful!");
      setForm({ check_in: "", check_out: "", guests: 1, whatsapp_number: "" });
    } catch (err) {
      console.error(err.response ? err.response.data : err);
      alert("Booking failed: " + JSON.stringify(err.response.data));
    }
  };

  if (loading) return <p>Loading room...</p>;
  if (!room) return <p>Room not found.</p>;

  return (
    <div className="container my-4">
      <h2>{room.title}</h2>
      <img
        src={room.image}
        alt={room.title}
        className="img-fluid mb-3"
        style={{ maxHeight: "400px", objectFit: "cover" }}
      />
      <p>Category: {room.category}</p>
      <p>Type: {room.room_type}</p>

      <h4>Book this Room</h4>
      <form onSubmit={handleBooking} className="w-50">
        <div className="mb-3">
          <label>Check-in</label>
          <input
            type="date"
            name="check_in"
            value={form.check_in}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label>Check-out</label>
          <input
            type="date"
            name="check_out"
            value={form.check_out}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label>Guests</label>
          <input
            type="number"
            name="guests"
            value={form.guests}
            onChange={handleChange}
            className="form-control"
            min="1"
            required
          />
        </div>
        <div className="mb-3">
          <label>WhatsApp Number</label>
          <input
            type="text"
            name="whatsapp_number"
            value={form.whatsapp_number}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <button type="submit" className="btn btn-success">
          Book Now
        </button>
      </form>
    </div>
  );
};

export default RoomDetail;
