import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Form, Button, Card, Spinner, Alert } from "react-bootstrap";
import axios from "axios";

const BookRoom = () => {
  const { id } = useParams(); // room id
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    check_in: "",
    check_out: "",
    guests: 1,
    whatsapp_number: "",
  });

  // Fetch room details
  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/rooms/${id}/`)
      .then(res => {
        setRoom(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const token = localStorage.getItem("access_token"); // JWT token

    axios.post(`http://127.0.0.1:8000/api/book-room/${id}/`, formData, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        setSubmitting(false);
        alert("Room booked successfully!");
        navigate("/my-room-bookings");
      })
      .catch(err => {
        setSubmitting(false);
        if (err.response && err.response.data) {
          setError(JSON.stringify(err.response.data));
        } else {
          setError("Something went wrong!");
        }
      });
  };

  if (loading) return <Container className="text-center my-5"><Spinner animation="border" /></Container>;
  if (!room) return <Container className="text-center my-5"><h3>Room not found!</h3></Container>;

  return (
    <Container className="py-5">
      <Card className="p-4 shadow-sm">
        <h2 className="mb-4">Book Room: {room.title}</h2>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Check-in Date</Form.Label>
            <Form.Control
              type="date"
              name="check_in"
              value={formData.check_in}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Check-out Date</Form.Label>
            <Form.Control
              type="date"
              name="check_out"
              value={formData.check_out}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Guests</Form.Label>
            <Form.Control
              type="number"
              name="guests"
              min="1"
              value={formData.guests}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>WhatsApp Number</Form.Label>
            <Form.Control
              type="text"
              name="whatsapp_number"
              value={formData.whatsapp_number}
              onChange={handleChange}
              placeholder="+919876543210"
              required
            />
          </Form.Group>

          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? "Booking..." : "Book Now"}
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default BookRoom;
