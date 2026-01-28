import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Card, Spinner } from "react-bootstrap";
import axios from "axios";

const PlaceDetail = () => {
  const { id } = useParams(); // Get place id from URL
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/trending-places/${id}/`)
      .then((res) => {
        setPlace(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching place detail:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!place) {
    return <h3 className="text-center mt-5">Place not found!</h3>;
  }

  return (
    <Container className="my-5">
      <Card className="shadow-lg">
        <Card.Img
          variant="top"
          src={`http://127.0.0.1:8000${place.image}`}
          style={{ height: "400px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{place.title}</Card.Title>
          <Card.Text>{place.description}</Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default PlaceDetail;
