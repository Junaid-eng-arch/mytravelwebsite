// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import { Link } from "react-router-dom";

// // const Package = () => {
// //   const [packages, setPackages] = useState([]);

// //   useEffect(() => {
// //     axios
// //       .get("http://127.0.0.1:8000/api/packages/")
// //       .then((res) => setPackages(res.data))
// //       .catch((err) => console.error(err));
// //   }, []);

// //   return (
// //     <div className="row">
// //       {packages.map((p) => (
// //         <div className="col-md-4 mb-4" key={p.id1}>
// //           <div className="card">
// //             <img src={p.image} className="card-img-top" alt={p.title} />
// //             <div className="card-body">
// //               <h5 className="card-title">{p.title}</h5>
// //               <Link to={`/packages/${p.id}`} className="btn btn-primary">
// //   View / Book
// // </Link>
// //             </div>
// //           </div>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // };

// // export default Package;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";

// const Package = () => {
//   const [packages, setPackages] = useState([]);
//   const [hoveredCard, setHoveredCard] = useState(null);

//   useEffect(() => {
//     axios
//       .get("http://127.0.0.1:8000/api/packages/")
//       .then((res) => setPackages(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <div className="container my-5">
//       {/* Header Section */}
//       <div className="text-center mb-5">
//         <h2 className="fw-bold mb-3" style={{ color: '#1e7e34' }}>
//           🌿 Explore Our Packages
//         </h2>
//         <p className="text-muted">
//           Choose from our curated eco-tourism experiences across Kerala
//         </p>
//         <div className="mx-auto" style={{ 
//           width: '80px', 
//           height: '3px', 
//           background: 'linear-gradient(90deg, #28a745, #20c997)',
//           borderRadius: '2px'
//         }}></div>
//       </div>

//       <div className="row g-4">
//         {packages.map((p, index) => (
//           <div className="col-md-4 mb-4" key={p.id1}>
//             <div 
//               className="card package-card h-100 border-0 shadow-sm overflow-hidden"
//               onMouseEnter={() => setHoveredCard(index)}
//               onMouseLeave={() => setHoveredCard(null)}
//               style={{
//                 transition: 'all 0.4s ease',
//                 transform: hoveredCard === index ? 'translateY(-10px)' : 'translateY(0)',
//               }}
//             >
//               {/* Image Container */}
//               <div className="position-relative overflow-hidden" style={{ height: '250px' }}>
//                 <img 
//                   src={p.image} 
//                   className="card-img-top w-100 h-100" 
//                   alt={p.title}
//                   style={{
//                     objectFit: 'cover',
//                     transition: 'transform 0.5s ease',
//                     transform: hoveredCard === index ? 'scale(1.1)' : 'scale(1)'
//                   }}
//                 />
//                 {/* Gradient Overlay */}
//                 <div 
//                   className="position-absolute top-0 start-0 w-100 h-100"
//                   style={{
//                     background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.4) 100%)',
//                     opacity: hoveredCard === index ? 1 : 0.6,
//                     transition: 'opacity 0.3s ease'
//                   }}
//                 ></div>
                
//                 {/* Badge */}
//                 <div className="position-absolute top-0 end-0 m-3">
//                   <span className="badge bg-success px-3 py-2">
//                     Featured
//                   </span>
//                 </div>
//               </div>

//               {/* Card Body */}
//               <div className="card-body p-4 d-flex flex-column">
//                 <h5 className="card-title fw-bold mb-3" style={{ 
//                   color: '#1e7e34',
//                   fontSize: '1.2rem'
//                 }}>
//                   {p.title}
//                 </h5>
                
//                 {/* Bottom Section */}
//                 <div className="mt-auto">
//                   <Link 
//                     to={`/packages/${p.id}`} 
//                     className="btn btn-success w-100 rounded-pill py-2 fw-semibold"
//                     style={{
//                       transition: 'all 0.3s ease',
//                       transform: hoveredCard === index ? 'translateX(0)' : 'translateX(0)',
//                       boxShadow: hoveredCard === index ? '0 4px 12px rgba(40, 167, 69, 0.3)' : 'none'
//                     }}
//                   >
//                     View / Book →
//                   </Link>
//                 </div>
//               </div>

//               {/* Bottom Border Animation */}
//               <div 
//                 className="position-absolute bottom-0 start-0 w-100"
//                 style={{
//                   height: '4px',
//                   background: 'linear-gradient(90deg, #28a745 0%, #20c997 100%)',
//                   transform: hoveredCard === index ? 'scaleX(1)' : 'scaleX(0)',
//                   transformOrigin: 'left',
//                   transition: 'transform 0.4s ease'
//                 }}
//               ></div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         .package-card {
//           position: relative;
//         }

//         .package-card:hover {
//           box-shadow: 0 12px 35px rgba(40, 167, 69, 0.2) !important;
//         }

//         .package-card::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: linear-gradient(135deg, rgba(40, 167, 69, 0.05) 0%, transparent 100%);
//           opacity: 0;
//           transition: opacity 0.3s ease;
//           pointer-events: none;
//           z-index: 1;
//         }

//         .package-card:hover::before {
//           opacity: 1;
//         }

//         .btn-success:hover {
//           background-color: #1e7e34 !important;
//           border-color: #1e7e34 !important;
//           transform: translateY(-2px);
//         }

//         .badge {
//           font-weight: 500;
//           font-size: 0.85rem;
//           letter-spacing: 0.5px;
//         }

//         @media (max-width: 768px) {
//           .package-card {
//             margin-bottom: 1.5rem;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Package;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Package = () => {
  const [packages, setPackages] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(null);
  const navigate = useNavigate();

  // ✅ SAFE TOKEN FETCH (handles all cases)
  const getToken = () => {
    return (
      localStorage.getItem("access_token") ||
      localStorage.getItem("access") ||
      localStorage.getItem("token")
    );
  };

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/packages/")
      .then((res) => setPackages(res.data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ LOGIN CHECK (FIXED)
  const handleViewBook = (id) => {
    const token = getToken();

    console.log("JWT Token:", token); // debug

    if (!token) {
      alert("Please login to book packages");
      navigate("/login");
      return;
    }

    navigate(`/packages/${id}`);
  };
  console.log(packages);

  return (
    <div className="container my-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="fw-bold mb-3" style={{ color: "#1e7e34" }}>
          🌿 Explore Our Packages
        </h2>
        <p className="text-muted">
          Choose from our curated eco-tourism experiences across Kerala
        </p>
        <div
          className="mx-auto"
          style={{
            width: "80px",
            height: "3px",
            background: "linear-gradient(90deg, #28a745, #20c997)",
            borderRadius: "2px",
          }}
        ></div>
      </div>

      <div className="row g-4">
        {packages.map((p, index) => (
          <div className="col-md-4" key={p.id}>
            <div
              className="card h-100 border-0 shadow-sm overflow-hidden"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                transition: "all 0.4s ease",
                transform:
                  hoveredCard === index
                    ? "translateY(-10px)"
                    : "translateY(0)",
              }}
            >
              {/* Image */}
              <div
                className="position-relative overflow-hidden"
                style={{ height: "250px" }}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-100 h-100"
                  style={{
                    objectFit: "cover",
                    transition: "0.5s",
                    transform:
                      hoveredCard === index ? "scale(1.1)" : "scale(1)",
                  }}
                />
                <div
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.5))",
                  }}
                ></div>
                <span className="badge bg-success position-absolute top-0 end-0 m-3">
                  Featured
                </span>
              </div>

              {/* Body */}
              <div className="card-body d-flex flex-column p-4">
                <h5 className="fw-bold mb-3" style={{ color: "#1e7e34" }}>
                  {p.title}
                </h5>

                <div className="mt-auto">
                  {/* ✅ LOGIN-PROTECTED BUTTON */}
                  <button
                    className="btn btn-success w-100 rounded-pill py-2 fw-semibold"
                    onClick={() => handleViewBook(p.id)}
                  >
                    View / Book →
                  </button>
                </div>
              </div>

              {/* Bottom animation */}
              <div
                style={{
                  height: "4px",
                  background:
                    "linear-gradient(90deg, #28a745, #20c997)",
                  transform:
                    hoveredCard === index ? "scaleX(1)" : "scaleX(0)",
                  transition: "0.4s",
                  transformOrigin: "left",
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Package;

