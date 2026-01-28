// import React, { useEffect, useState } from "react";
// import { Carousel, Button, Spinner } from "react-bootstrap";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const TrendingPlaces = () => {
//   const [places, setPlaces] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios
//       .get("http://127.0.0.1:8000/api/trending-places/")
//       .then((res) => {
//         setPlaces(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching trending places:", err);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return (
//       <div className="text-center my-5" style={{ minHeight: "500px", display: "flex", alignItems: "center", justifyContent: "center" }}>
//         <div>
//           <Spinner animation="border" variant="primary" style={{ width: "3rem", height: "3rem" }} />
//           <p className="mt-3 text-muted">Loading trending destinations...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="my-5">
//       <Carousel 
//         indicators={true} 
//         controls={true}
//         interval={4000} 
//         pause="hover"
//         fade
//       >
//         {places.map((place, index) => (
//           <Carousel.Item key={place.id}>
//             <div 
//               style={{
//                 position: "relative",
//                 height: "600px",
//                 width: "100%",
//                 overflow: "hidden"
//               }}
//             >
//               {/* Background Image */}
//               <div
//                 style={{
//                   position: "absolute",
//                   top: 0,
//                   left: 0,
//                   right: 0,
//                   bottom: 0,
//                   backgroundImage: `url(http://127.0.0.1:8000${place.image})`,
//                   backgroundSize: "cover",
//                   backgroundPosition: "center",
//                   backgroundRepeat: "no-repeat",
//                   transform: "scale(1)",
//                   transition: "transform 8s ease-out"
//                 }}
//                 className="carousel-bg-image"
//               />
              
//               {/* Gradient Overlay */}
//               <div
//                 style={{
//                   position: "absolute",
//                   top: 0,
//                   left: 0,
//                   right: 0,
//                   bottom: 0,
//                   background: "linear-gradient(to right, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0.1) 100%)"
//                 }}
//               />

//               {/* Content Card */}
//               <div 
//                 className="container h-100"
//                 style={{
//                   position: "relative",
//                   zIndex: 2
//                 }}
//               >
//                 <div className="row h-100 align-items-center">
//                   <div className="col-lg-6 col-md-8">
//                     <div
//                       style={{
//                         backgroundColor: "rgba(255, 255, 255, 0.98)",
//                         borderRadius: "24px",
//                         padding: "48px 40px",
//                         boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
//                         maxWidth: "550px",
//                         animation: "slideInLeft 0.8s ease-out"
//                       }}
//                     >
//                       {/* Badge */}
//                       <div className="mb-3">
//                         <span
//                           style={{
//                             display: "inline-block",
//                             backgroundColor: "#ff6b6b",
//                             color: "white",
//                             padding: "8px 20px",
//                             borderRadius: "20px",
//                             fontSize: "0.85rem",
//                             fontWeight: "600",
//                             letterSpacing: "0.5px",
//                             textTransform: "uppercase"
//                           }}
//                         >
//                           🔥 Trending #{index + 1}
//                         </span>
//                       </div>

//                       {/* Title */}
//                       <h1
//                         style={{
//                           fontSize: "2.5rem",
//                           fontWeight: "700",
//                           color: "#1a1a1a",
//                           marginBottom: "20px",
//                           lineHeight: "1.2",
//                           fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
//                         }}
//                       >
//                         {place.title}
//                       </h1>

//                       {/* Description */}
//                       {/* <p
//                         style={{
//                           fontSize: "1.1rem",
//                           color: "#4a5568",
//                           lineHeight: "1.7",
//                           marginBottom: "32px",
//                           fontFamily: "'Inter', sans-serif"
//                         }}
//                       >
//                         {place.description}
//                       </p> */}

//                       {/* CTA Button */}
//                       <Button
//                         onClick={() => navigate(`/places/${place.id}`)}
//                         style={{
//                           backgroundColor: "#0066ff",
//                           border: "none",
//                           borderRadius: "12px",
//                           padding: "16px 40px",
//                           fontSize: "1rem",
//                           fontWeight: "600",
//                           boxShadow: "0 4px 14px rgba(0, 102, 255, 0.4)",
//                           transition: "all 0.3s ease",
//                           fontFamily: "'Inter', sans-serif"
//                         }}
//                         onMouseEnter={(e) => {
//                           e.currentTarget.style.backgroundColor = "#0052cc";
//                           e.currentTarget.style.transform = "translateY(-2px)";
//                           e.currentTarget.style.boxShadow = "0 6px 20px rgba(0, 102, 255, 0.5)";
//                         }}
//                         onMouseLeave={(e) => {
//                           e.currentTarget.style.backgroundColor = "#0066ff";
//                           e.currentTarget.style.transform = "translateY(0)";
//                           e.currentTarget.style.boxShadow = "0 4px 14px rgba(0, 102, 255, 0.4)";
//                         }}
//                       >
//                         Explore Now
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </Carousel.Item>
//         ))}
//       </Carousel>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
        
//         @keyframes slideInLeft {
//           from {
//             opacity: 0;
//             transform: translateX(-50px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         .carousel-item.active .carousel-bg-image {
//           transform: scale(1.1);
//         }
        
//         .carousel-control-prev,
//         .carousel-control-next {
//           width: 60px;
//           height: 60px;
//           top: 50%;
//           transform: translateY(-50%);
//           opacity: 0;
//           transition: opacity 0.3s ease;
//         }

//         .carousel:hover .carousel-control-prev,
//         .carousel:hover .carousel-control-next {
//           opacity: 1;
//         }
        
//         .carousel-control-prev {
//           left: 30px;
//         }
        
//         .carousel-control-next {
//           right: 30px;
//         }
        
//         .carousel-control-prev-icon,
//         .carousel-control-next-icon {
//           width: 50px;
//           height: 50px;
//           background-color: rgba(255, 255, 255, 0.9);
//           border-radius: 50%;
//           padding: 12px;
//         }

//         .carousel-control-prev-icon {
//           background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23000'%3e%3cpath d='M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z'/%3e%3c/svg%3e");
//         }

//         .carousel-control-next-icon {
//           background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23000'%3e%3cpath d='M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e");
//         }
        
//         .carousel-indicators {
//           bottom: 30px;
//         }
        
//         .carousel-indicators [data-bs-target] {
//           width: 12px;
//           height: 12px;
//           border-radius: 50%;
//           background-color: rgba(255, 255, 255, 0.5);
//           border: none;
//           margin: 0 6px;
//           transition: all 0.3s ease;
//         }
        
//         .carousel-indicators .active {
//           width: 32px;
//           border-radius: 6px;
//           background-color: rgba(255, 255, 255, 0.95);
//         }

//         @media (max-width: 768px) {
//           .carousel-item > div {
//             height: 500px !important;
//           }
          
//           .carousel-item h1 {
//             font-size: 2rem !important;
//           }
          
//           .carousel-item > div > div > div > div > div {
//             padding: 32px 24px !important;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default TrendingPlaces;



// import React, { useEffect, useState } from "react";
// import { Carousel, Spinner } from "react-bootstrap";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const TrendingPlaces = () => {
//   const [places, setPlaces] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios
//       .get("http://127.0.0.1:8000/api/trending-places/")
//       .then((res) => {
//         setPlaces(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching trending places:", err);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return (
//       <div className="text-center my-5" style={{ minHeight: "500px", display: "flex", alignItems: "center", justifyContent: "center" }}>
//         <div>
//           <Spinner animation="border" variant="primary" style={{ width: "3rem", height: "3rem" }} />
//           <p className="mt-3 text-muted">Loading trending destinations...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="trending-section">
//       <Carousel 
//         indicators={true} 
//         controls={true}
//         interval={5000} 
//         pause={false}
//         fade
//       >
//         {places.map((place) => (
//           <Carousel.Item key={place.id} onClick={() => navigate(`/places/${place.id}`)} style={{ cursor: 'pointer' }}>
//             <div className="carousel-viewport">
//               {/* Background Image with darken filter to match screenshot */}
//               <div
//                 className="carousel-hero-img"
//                 style={{
//                   backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.4)), url(http://127.0.0.1:8000${place.image})`,
//                 }}
//               />
              
//               <div className="container h-100 position-relative">
//                 <div className="content-box">
//                   <p className="script-tagline">
//                     Escape to the Cloud-Kissed Hills
//                   </p>
//                   <h1 className="display-title">
//                     {place.title}
//                   </h1>
//                 </div>
//               </div>

//               {/* Mock WhatsApp Button from screenshot */}
//               <div className="wa-help-btn">
//                 <div className="wa-content">
//                   <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
//                     <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.522-2.961-2.638-.087-.117-.708-.941-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217s.231.006.332.013c.105.007.246-.04.385.293.144.346.491 1.2.534 1.287.043.087.072.188.014.303-.058.117-.087.188-.173.289l-.26.303c-.087.101-.177.211-.077.385.101.173.447.737.958 1.192.658.584 1.212.765 1.385.852.173.087.274.072.376-.043.101-.117.433-.505.548-.678.117-.173.231-.144.39-.087s1.011.477 1.184.563c.173.087.289.13.332.202.045.072.045.419-.1.824z"/>
//                   </svg>
//                   <span>How can I help you?</span>
//                 </div>
//               </div>
//             </div>
//           </Carousel.Item>
//         ))}
//       </Carousel>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&family=Inter:wght@300;500;700&display=swap');

//         .carousel-viewport {
//           position: relative;
//           height: 600px;
//           width: 100%;
//           overflow: hidden;
//           background: #000;
//         }

//         .carousel-hero-img {
//           position: absolute;
//           top: 0; left: 0; right: 0; bottom: 0;
//           background-size: cover;
//           background-position: center;
//           transition: transform 10s linear;
//         }

//         .carousel-item.active .carousel-hero-img {
//           transform: scale(1.15);
//         }

//         .content-box {
//           position: absolute;
//           bottom: 100px;
//           left: 15px;
//           color: white;
//           z-index: 5;
//         }

//         .script-tagline {
//           font-family: 'Dancing Script', cursive;
//           font-size: 2.2rem;
//           color: #f8e1b9; /* Sandy gold color from image */
//           margin-bottom: 0;
//           text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
//         }

//         .display-title {
//           font-family: 'Inter', sans-serif;
//           font-size: 5rem;
//           font-weight: 500;
//           margin-top: -10px;
//           letter-spacing: -2px;
//           text-transform: capitalize;
//         }

//         /* WhatsApp Button */
//         .wa-help-btn {
//           position: absolute;
//           bottom: 30px;
//           right: 30px;
//           z-index: 10;
//         }

//         .wa-content {
//           background-color: #25D366;
//           color: white;
//           padding: 8px 18px;
//           border-radius: 50px;
//           font-family: 'Inter', sans-serif;
//           font-size: 14px;
//           font-weight: 500;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           box-shadow: 0 4px 12px rgba(0,0,0,0.3);
//         }

//         /* Custom Dots */
//         .carousel-indicators [data-bs-target] {
//           width: 10px;
//           height: 10px;
//           border-radius: 50%;
//           background-color: rgba(255,255,255,0.4);
//           border: none;
//         }
        
//         .carousel-indicators .active {
//           background-color: #fff;
//           transform: scale(1.2);
//         }

//         /* Hide default arrows unless hovering */
//         .carousel-control-prev, .carousel-control-next {
//           opacity: 0;
//           transition: opacity 0.3s;
//         }
//         .trending-section:hover .carousel-control-prev,
//         .trending-section:hover .carousel-control-next {
//           opacity: 0.7;
//         }

//         @media (max-width: 768px) {
//           .carousel-viewport { height: 450px; }
//           .display-title { font-size: 3rem; }
//           .script-tagline { font-size: 1.5rem; }
//           .wa-help-btn { bottom: 20px; right: 20px; scale: 0.8; }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default TrendingPlaces;



import React, { useEffect, useState } from "react";
import { Carousel, Spinner } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const TrendingPlaces = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/trending-places/")
      .then((res) => {
        setPlaces(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching trending places:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center my-5" style={{ minHeight: "500px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div>
          <Spinner animation="border" variant="primary" style={{ width: "3rem", height: "3rem" }} />
          <p className="mt-3 text-muted">Loading trending destinations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="trending-section">
      <Carousel 
        indicators={true} 
        controls={true}
        interval={5000} 
        pause={false}
        fade
      >
        {places.map((place) => (
          <Carousel.Item 
            key={place.id} 
            onClick={() => navigate(`/places/${place.id}`)} 
            style={{ cursor: 'pointer' }}
          >
            <div className="carousel-viewport">
              {/* Background Image */}
              <div
                className="carousel-hero-img"
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.4)), url(http://127.0.0.1:8000${place.image})`,
                }}
              />
              
              <div className="container h-100 position-relative">
                <div className="content-box">
                  <p className="script-tagline">
                    Escape to the Cloud-Kissed Hills
                  </p>
                  <h1 className="display-title">
                    {place.title}
                  </h1>
                </div>
              </div>

              {/* FUNCTIONAL WHATSAPP LINK */}
              <a 
                href={`https://wa.me/919656586984?text=Hi! I need help regarding the package: ${place.title}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="wa-help-btn"
                style={{ textDecoration: 'none' }}
                onClick={(e) => e.stopPropagation()} // Prevents navigating to the details page
              >
                <div className="wa-content">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.522-2.961-2.638-.087-.117-.708-.941-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217s.231.006.332.013c.105.007.246-.04.385.293.144.346.491 1.2.534 1.287.043.087.072.188.014.303-.058.117-.087.188-.173.289l-.26.303c-.087.101-.177.211-.077.385.101.173.447.737.958 1.192.658.584 1.212.765 1.385.852.173.087.274.072.376-.043.101-.117.433-.505.548-.678.117-.173.231-.144.39-.087s1.011.477 1.184.563c.173.087.289.13.332.202.045.072.045.419-.1.824z"/>
                  </svg>
                  <span>How can I help you?</span>
                </div>
              </a>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&family=Inter:wght@300;500;700&display=swap');

        .carousel-viewport {
          position: relative;
          height: 600px;
          width: 100%;
          overflow: hidden;
          background: #000;
        }

        .carousel-hero-img {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background-size: cover;
          background-position: center;
          transition: transform 10s linear;
        }

        .carousel-item.active .carousel-hero-img {
          transform: scale(1.15);
        }

        .content-box {
          position: absolute;
          bottom: 100px;
          left: 15px;
          color: white;
          z-index: 5;
        }

        .script-tagline {
          font-family: 'Dancing Script', cursive;
          font-size: 2.2rem;
          color: #f8e1b9;
          margin-bottom: 0;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }

        .display-title {
          font-family: 'Inter', sans-serif;
          font-size: 5rem;
          font-weight: 500;
          margin-top: -10px;
          letter-spacing: -2px;
          text-transform: capitalize;
        }

        .wa-help-btn {
          position: absolute;
          bottom: 30px;
          right: 30px;
          z-index: 10;
        }

        .wa-content {
          background-color: #25D366;
          color: white;
          padding: 8px 18px;
          border-radius: 50px;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          transition: background-color 0.3s ease, transform 0.2s ease;
        }

        .wa-content:hover {
          background-color: #1ebd59;
          transform: translateY(-2px);
        }

        .carousel-indicators [data-bs-target] {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: rgba(255,255,255,0.4);
          border: none;
        }
        
        .carousel-indicators .active {
          background-color: #fff;
          transform: scale(1.2);
        }

        @media (max-width: 768px) {
          .carousel-viewport { height: 450px; }
          .display-title { font-size: 3rem; }
          .script-tagline { font-size: 1.5rem; }
          .wa-help-btn { bottom: 20px; right: 20px; scale: 0.8; }
        }
      `}</style>
    </div>
  );
};

export default TrendingPlaces;
