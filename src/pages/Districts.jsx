// import React from "react";
// import { Container, Row, Col, Card, Button } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";

// // 🔹 Import images from src/assets
// import thiruvananthapuram from "../assets/thiruvananthapuram.jpg";
// import kollam from "../assets/kollam.jpg";
// import pathanamthitta from "../assets/pathanamthitta.jpg";
// import alappuzha from "../assets/alappuzha.jpg";
// import kottayam from "../assets/kottayam.jpg";
// import idukki from "../assets/idukki.jpg";
// import ernakulam from "../assets/ernakulam.jpg";
// import thrissur from "../assets/thrissur.jpg";
// import palakkad from "../assets/palakkad.jpg";
// import malappuram from "../assets/malappuram.jpg";
// import kozhikode from "../assets/kozhikode.jpg";
// import wayanad from "../assets/wayanad.jpg";
// import kannur from "../assets/kannur.jpg";
// import kasargod from "../assets/kasargod.jpg";

// // 🔹 14 districts with name + imported image
// const districts = [
//   { name: "Thiruvananthapuram", image: thiruvananthapuram },
//   { name: "Kollam", image: kollam },
//   { name: "Pathanamthitta", image: pathanamthitta },
//   { name: "Alappuzha", image: alappuzha },
//   { name: "Kottayam", image: kottayam },
//   { name: "Idukki", image: idukki },
//   { name: "Ernakulam", image: ernakulam },
//   { name: "Thrissur", image: thrissur },
//   { name: "Palakkad", image: palakkad },
//   { name: "Malappuram", image: malappuram },
//   { name: "Kozhikode", image: kozhikode },
//   { name: "Wayanad", image: wayanad },
//   { name: "Kannur", image: kannur },
//   { name: "Kasargod", image: kasargod },
// ];

// const Districts = () => {
//   const navigate = useNavigate();

//   return (
//     <Container className="my-5">
//       <h2 className="text-center mb-4">🏞️ Explore Kerala Districts</h2>
//       <Row>
//         {districts.map((district) => (
//           <Col key={district.name} xs={12} sm={6} md={4} lg={3} className="mb-4">
//             <Card className="shadow-sm h-100 text-center">
//               <Card.Img
//                 variant="top"
//                 src={district.image}
//                 style={{ height: "180px", objectFit: "cover" }}
//               />
//               <Card.Body className="d-flex flex-column">
//                 <Card.Title>{district.name}</Card.Title>
//                 <Button
//                   variant="primary"
//                   className="mt-auto"
//                   onClick={() =>
//                     navigate(`/places-by-district/${district.name}`)
//                   }
//                 >
//                   View Places
//                 </Button>
//               </Card.Body>
//             </Card>
//           </Col>
//         ))}
//       </Row>
//     </Container>
//   );
// };

// export default Districts;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

// 🔹 Import images from src/assets
import thiruvananthapuram from "../assets/thiruvananthapuram.jpg";
import kollam from "../assets/kollam.jpg";
import pathanamthitta from "../assets/pathanamthitta.jpg";
import alappuzha from "../assets/alappuzha.jpg";
import kottayam from "../assets/kottayam.jpg";
import idukki from "../assets/idukki.jpg";
import ernakulam from "../assets/ernakulam.jpg";
import thrissur from "../assets/thrissur.jpg";
import palakkad from "../assets/palakkad.jpg";
import malappuram from "../assets/malappuram.jpg";
import kozhikode from "../assets/kozhikode.jpg";
import wayanad from "../assets/wayanad.jpg";
import kannur from "../assets/kannur.jpg";
import kasargod from "../assets/kasargod.jpg";

// 🔹 14 districts with name + imported image + region
const districts = [
  { name: "Thiruvananthapuram", image: thiruvananthapuram, region: "South Kerala" },
  { name: "Kollam", image: kollam, region: "South Kerala" },
  { name: "Pathanamthitta", image: pathanamthitta, region: "South Kerala" },
  { name: "Alappuzha", image: alappuzha, region: "Central Kerala" },
  { name: "Kottayam", image: kottayam, region: "Central Kerala" },
  { name: "Idukki", image: idukki, region: "Central Kerala" },
  { name: "Ernakulam", image: ernakulam, region: "Central Kerala" },
  { name: "Thrissur", image: thrissur, region: "Central Kerala" },
  { name: "Palakkad", image: palakkad, region: "Central Kerala" },
  { name: "Malappuram", image: malappuram, region: "North Kerala" },
  { name: "Kozhikode", image: kozhikode, region: "North Kerala" },
  { name: "Wayanad", image: wayanad, region: "North Kerala" },
  { name: "Kannur", image: kannur, region: "North Kerala" },
  { name: "Kasargod", image: kasargod, region: "North Kerala" },
];

const Districts = () => {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleNavigate = (districtName) => {
    navigate(`/places-by-district/${districtName}`);
  };

  return (
    <div className="districts-page">
      {/* Hero Section */}
      <div className="hero-section position-relative text-white text-center py-5" style={{
        background: 'linear-gradient(135deg, #1e7e34 0%, #28a745 100%)',
        overflow: 'hidden'
      }}>
        <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10" style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}></div>
        <div className="container position-relative">
          <h1 className="display-4 fw-bold mb-3">Explore Kerala Districts</h1>
          <p className="lead mb-4">Discover the natural beauty and rich heritage across God's Own Country</p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <div className="badge bg-white text-success px-3 py-2">14 Districts</div>
            <div className="badge bg-white text-success px-3 py-2">100+ Destinations</div>
            <div className="badge bg-white text-success px-3 py-2">Eco-Tourism</div>
          </div>
        </div>
      </div>

      {/* Districts Grid */}
      <div className="container my-5 py-4">
        <div className="row g-4">
          {districts.map((district, index) => (
            <div key={district.name} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div 
                className="card district-card h-100 border-0 shadow-sm overflow-hidden"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => handleNavigate(district.name)}
                style={{
                  cursor: 'pointer',
                  transition: 'all 0.4s ease',
                  transform: hoveredCard === index ? 'translateY(-10px)' : 'translateY(0)',
                }}
              >
                <div className="position-relative overflow-hidden" style={{ height: '220px' }}>
                  <img
                    src={district.image}
                    alt={district.name}
                    className="card-img-top"
                    style={{ 
                      height: '100%', 
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease',
                      transform: hoveredCard === index ? 'scale(1.15)' : 'scale(1)'
                    }}
                  />
                  {/* Gradient Overlay */}
                  <div 
                    className="position-absolute bottom-0 start-0 w-100 p-3"
                    style={{
                      background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <div className="d-flex align-items-center text-white">
                      <FaMapMarkerAlt className="me-2" size={14} />
                      <small className="text-white-50">{district.region}</small>
                    </div>
                  </div>

                  {/* Top Right Badge */}
                  <div 
                    className="position-absolute top-0 end-0 m-2"
                    style={{
                      opacity: hoveredCard === index ? 1 : 0,
                      transition: 'opacity 0.3s ease'
                    }}
                  >
                    <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center" 
                         style={{ width: '35px', height: '35px' }}>
                      <FaArrowRight size={14} />
                    </div>
                  </div>
                </div>

                <div className="card-body p-3">
                  <h5 className="card-title mb-2 fw-bold" style={{ fontSize: '1.1rem' }}>
                    {district.name}
                  </h5>
                  
                  <div 
                    className="view-places-btn d-flex align-items-center justify-content-between text-success fw-semibold small"
                    style={{
                      transition: 'all 0.3s ease',
                      transform: hoveredCard === index ? 'translateX(5px)' : 'translateX(0)'
                    }}
                  >
                    <span>Explore Places</span>
                    <FaArrowRight size={12} />
                  </div>
                </div>

                {/* Bottom colored border */}
                <div 
                  className="position-absolute bottom-0 start-0 w-100"
                  style={{
                    height: '3px',
                    background: 'linear-gradient(90deg, #28a745 0%, #20c997 100%)',
                    transform: hoveredCard === index ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.4s ease'
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      

      <style jsx>{`
        .district-card {
          position: relative;
        }

        .district-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(40, 167, 69, 0.1) 0%, transparent 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          z-index: 1;
        }

        .district-card:hover::before {
          opacity: 1;
        }

        .district-card:hover {
          box-shadow: 0 10px 30px rgba(40, 167, 69, 0.2) !important;
        }

        .badge {
          font-weight: 500;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .hero-section h1 {
            font-size: 2rem;
          }
          
          .hero-section .lead {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Districts;
