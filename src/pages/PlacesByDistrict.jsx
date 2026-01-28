import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Card, Button, Row, Col, Container } from "react-bootstrap";

const PlacesByDistrict = () => {
  const { district } = useParams();
  const navigate = useNavigate();
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/places/") // Your API
      .then((res) => {
        const filtered = res.data.filter(
          (place) => place.district.toLowerCase() === district.toLowerCase()
        );
        setPlaces(filtered);
      })
      .catch((err) => console.log(err));
  }, [district]);

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">🏞️ Places in {district}</h2>
      <Row>
        {places.length > 0 ? (
          places.map((place) => (
            <Col key={place.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <Card className="shadow-sm h-100 text-center">
                <Card.Img
                  variant="top"
                  src={place.image}
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{place.name}</Card.Title>
                  <Button
                    variant="primary"
                    className="mt-auto"
                    onClick={() => navigate(`/places/detail/${place.id}`)}
                  >
                    View Place
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <p className="text-center">No places found in {district}.</p>
        )}
      </Row>
    </Container>
  );
};

export default PlacesByDistrict;
