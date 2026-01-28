// import React from "react";
// import { 
//   FaEnvelope, 
//   FaPhoneAlt,
//   FaChevronRight
// } from "react-icons/fa";

// const Footer = () => {
//   return (
//     <footer className="position-relative text-white pt-5 pb-3 mt-auto" style={{
//       backgroundImage: 'url(https://images.unsplash.com/photo-1511497584788-876760111969?w=1920&q=80)',
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       backgroundRepeat: 'no-repeat'
//     }}>
//       {/* Dark overlay */}
//       <div className="position-absolute top-0 start-0 w-100 h-100" style={{
//         background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.85))',
//         zIndex: 1
//       }}></div>

//       <div className="container position-relative" style={{zIndex: 2}}>
//         <div className="row g-5 text-start">
          
//           {/* Column 1: Brand & About */}
//           <div className="col-lg-4 col-md-6">
//             <div className="d-flex align-items-center mb-4">
//               <div className="bg-white rounded-circle p-2 me-3" style={{width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
//                 <div className="text-success fw-bold text-center" style={{fontSize: '10px', lineHeight: '1.2'}}>
//                   <div>🌲</div>
//                   <div style={{fontSize: '8px'}}>FOREST</div>
//                 </div>
//               </div>
//               <div>
//                 <h4 className="fw-bold mb-0" style={{fontSize: '1.2rem'}}>Kerala Forest</h4>
//                 <h5 className="mb-0" style={{fontSize: '1rem'}}>Ecotourism</h5>
//               </div>
//             </div>
//             <p className="text-white-50" style={{textAlign: 'justify', fontSize: '0.95rem'}}>
//               The Kerala Forest Department manages ecotourism through the State Forest Development Agency 
//               (SFDA) and regional Forest Development Agencies (FDAs), using a Participatory Forest Management 
//               (PFM) approach. This approach ensures sustainability and actively involves tribal and forest-dependent 
//               communities, supporting their well-being.
//             </p>
            
//             {/* Government Logos */}
//             <div className="d-flex gap-3 mt-4">
//               <div className="bg-white rounded-circle p-2" style={{width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
//                 <span className="text-muted" style={{fontSize: '10px'}}>Kerala Govt Logo</span>
//               </div>
//               <div className="bg-white rounded-circle p-2" style={{width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
//                 <span className="text-muted" style={{fontSize: '10px'}}>Forest Dept Logo</span>
//               </div>
//             </div>
//           </div>

//           {/* Column 2: Useful Links */}
//           <div className="col-lg-4 col-md-6">
//             <h4 className="fw-bold mb-4 text-warning">Useful Links</h4>
//             <ul className="list-unstyled footer-links">
//               <li className="mb-2">
//                 <a href="https://kerala.gov.in" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none">
//                   <FaChevronRight className="me-2" size={10}/> Kerala Government
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="#minister" className="text-white text-decoration-none">
//                   <FaChevronRight className="me-2" size={10}/> Minister for Forest and Wildlife
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="https://www.keralatourism.org" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none">
//                   <FaChevronRight className="me-2" size={10}/> Kerala Tourism
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="#sfda" className="text-white text-decoration-none">
//                   <FaChevronRight className="me-2" size={10}/> SFDA
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="#eco-press" className="text-white text-decoration-none">
//                   <FaChevronRight className="me-2" size={10}/> Eco-Press
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="#products" className="text-white text-decoration-none">
//                   <FaChevronRight className="me-2" size={10}/> Vanasree Products
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="#refund" className="text-white text-decoration-none">
//                   <FaChevronRight className="me-2" size={10}/> Refund
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="#dos-donts" className="text-white text-decoration-none">
//                   <FaChevronRight className="me-2" size={10}/> Ecotourism Dos and Don'ts
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="#faq" className="text-white text-decoration-none">
//                   <FaChevronRight className="me-2" size={10}/> FAQ
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="#gallery" className="text-white text-decoration-none">
//                   <FaChevronRight className="me-2" size={10}/> Gallery
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Column 3: Contact Us */}
//           <div className="col-lg-4 col-md-6">
//             <h4 className="fw-bold mb-4 text-warning">Contact Us</h4>
            
//             <div className="d-flex mb-3 align-items-start">
//               <FaEnvelope className="text-warning me-3 mt-1" size={20} />
//               <div>
//                 <p className="text-white mb-0">keralaforestecotourism@gmail.com</p>
//               </div>
//             </div>

//             <div className="d-flex mb-3 align-items-start">
//               <FaPhoneAlt className="text-warning me-3 mt-1" size={18} />
//               <div>
//                 <p className="text-white-50 mb-1 small">Message Us for Technical Support</p>
//                 <p className="text-white mb-1">Working Time: 10:00am to 05:30pm</p>
//                 <p className="text-white-50 mb-1 small">(Offdays: Saturday & Sunday)</p>
//                 <p className="text-warning fw-bold mb-0">+919946972999</p>
//                 <p className="text-white-50 small">(Only For Technical Support)</p>
//               </div>
//             </div>

//             <a href="#admin" className="btn btn-success rounded-pill px-4 py-2 mt-3 text-decoration-none">
//               Admin Login
//             </a>

//             {/* Chatbot Icon */}
//             <div className="position-fixed bottom-0 end-0 mb-4 me-4" style={{zIndex: 1000}}>
//               <button className="btn btn-success rounded-circle p-3 shadow-lg" style={{width: '60px', height: '60px'}}>
//                 <span style={{fontSize: '24px'}}>💬</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         <hr className="my-4 border-secondary" />

//         {/* Copyright Section */}
//         <div className="text-center">
//           <p className="mb-0 text-white-50 small">
//             © {new Date().getFullYear()} Kerala Forest Ecotourism. All Rights Reserved.
//           </p>
//         </div>
//       </div>

//       {/* Translation Widget (top right) */}
//       <div className="position-fixed top-0 end-0 mt-3 me-3 bg-primary rounded-circle p-2" style={{zIndex: 1000, width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
//         <span className="text-white fw-bold">A अ</span>
//       </div>

//       <style jsx>{`
//         .footer-links a {
//           transition: all 0.3s ease;
//           display: inline-block;
//         }
//         .footer-links a:hover {
//           color: #ffc107 !important;
//           padding-left: 8px;
//         }
//         .btn-success:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 4px 12px rgba(25, 135, 84, 0.4);
//         }
//       `}</style>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaChevronRight
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="position-relative text-white pt-5 pb-4 mt-auto"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1511497584788-876760111969?w=1920&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* Dark Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.9))",
          zIndex: 1
        }}
      />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row g-5">

          {/* Brand & About */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center mb-4">
              <div
                className="bg-white rounded-circle d-flex align-items-center justify-content-center me-3"
                style={{ width: 60, height: 60 }}
              >
                <span className="fw-bold text-success">🌲</span>
              </div>
              <div>
                <h4 className="fw-bold mb-0">Kerala Forest</h4>
                <small className="text-white-50">Ecotourism</small>
              </div>
            </div>

            <p className="text-white-50 small text-justify">
              The Kerala Forest Department manages ecotourism through SFDA and
              regional FDAs using a Participatory Forest Management approach,
              ensuring sustainability and community participation.
            </p>
          </div>

          {/* Useful Links */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold text-warning mb-4">Useful Links</h5>
            <ul className="list-unstyled footer-links">
              {[
                "Kerala Government",
                "Minister for Forest",
                "Kerala Tourism",
                "SFDA",
                "Eco-Press",
                "Vanasree Products",
                "Refund",
                "Dos & Don’ts",
                "FAQ",
                "Gallery"
              ].map((item, i) => (
                <li key={i} className="mb-2">
                  <a href="#" className="text-white text-decoration-none">
                    <FaChevronRight size={10} className="me-2" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-4 col-md-6 position-relative">
            <h5 className="fw-bold text-warning mb-4">Contact Us</h5>

            <div className="d-flex mb-3">
              <FaEnvelope className="text-warning me-3 mt-1" />
              <p className="mb-0 text-white small">
                keralaforestecotourism@gmail.com
              </p>
            </div>

            <div className="d-flex mb-4">
              <FaPhoneAlt className="text-warning me-3 mt-1" />
              <div className="small">
                <p className="mb-1">10:00 AM – 05:30 PM</p>
                <p className="mb-1 text-white-50">Sat & Sun Off</p>
                <strong className="text-warning">
                  +91 99469 72999
                </strong>
              </div>
            </div>

            <a
              href="#admin"
              className="btn btn-success rounded-pill px-4"
            >
              Admin Login
            </a>

            {/* Chat Icon (footer-bound) */}
            <div className="position-absolute bottom-0 end-0 mb-2 me-2">
              <button
                className="btn btn-success rounded-circle shadow"
                style={{ width: 55, height: 55 }}
              >
                💬
              </button>
            </div>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <p className="text-center text-white-50 small mb-0">
          © {new Date().getFullYear()} Kerala Forest Ecotourism. All Rights Reserved.
        </p>
      </div>

      {/* Language Switch (footer-bound) */}
      <div className="position-absolute top-0 end-0 m-3">
        <div
          className="bg-primary rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
          style={{ width: 45, height: 45 }}
        >
          A अ
        </div>
      </div>

      <style jsx>{`
        .footer-links a {
          transition: all 0.3s ease;
        }
        .footer-links a:hover {
          color: #ffc107 !important;
          padding-left: 6px;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
