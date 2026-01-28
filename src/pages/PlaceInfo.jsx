import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Card, Button } from "react-bootstrap";

const PlaceInfo = () => {
  const { id } = useParams(); // Get place ID from URL
  const navigate = useNavigate();
  const [place, setPlace] = useState(null);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/places/${id}/`) // API for single place
      .then((res) => setPlace(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!place) {
    return <p className="text-center mt-5">Loading place details...</p>;
  }

  return (
    <Container className="my-5">
      <Button variant="secondary" onClick={() => navigate(-1)}>
        ← Back
      </Button>
      <Card className="mt-3 shadow-sm">
        <Card.Img
          variant="top"
          src={place.image}
          style={{ height: "400px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title className="mb-3">{place.name}</Card.Title>
          <p><strong>District:</strong> {place.district}</p>
          {place.description && (
            <p><strong>Description:</strong> {place.description}</p>
          )}
          {place.other_info && (
            <p><strong>Other Info:</strong> {place.other_info}</p>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default PlaceInfo;
