// import React, { useState } from "react";
// import axios from "axios";
// import Swal from "sweetalert2"; // 1. Import SweetAlert2
// import { FaUser, FaEnvelope, FaPhone, FaPen, FaPaperPlane } from "react-icons/fa";

// const ContactUs = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     number: "",
//     description: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);

//     axios.post("http://127.0.0.1:8000/api/contact/", formData)
//       .then((res) => {
//         setLoading(false);
//         setFormData({ name: "", email: "", number: "", description: "" });

//         // 2. SUCCESS ALERT
//         Swal.fire({
//           title: "Message Sent!",
//           text: "Thank you for reaching out. We will get back to you soon!",
//           icon: "success",
//           confirmButtonColor: "#0d6efd",
//           timer: 3000 // Automatically closes after 3 seconds
//         });
//       })
//       .catch((err) => {
//         setLoading(false);
        
//         // 3. ERROR ALERT
//         Swal.fire({
//           title: "Oops...",
//           text: "Something went wrong! Please check your connection.",
//           icon: "error",
//           confirmButtonColor: "#dc3545",
//         });
//       });
//   };

//   return (
//     <div className="container py-5">
//       <div className="row justify-content-center">
//         <div className="col-lg-8 shadow-lg p-5 rounded-4 bg-white border-0">
//           <h2 className="fw-bold mb-4 text-center">Contact Our Team</h2>
          
//           <form onSubmit={handleSubmit}>
//             <div className="row">
//               <div className="col-md-6 mb-3">
//                 <label className="form-label fw-semibold">Full Name</label>
//                 <div className="input-group">
//                   <span className="input-group-text bg-light"><FaUser className="text-primary"/></span>
//                   <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
//                 </div>
//               </div>
//               <div className="col-md-6 mb-3">
//                 <label className="form-label fw-semibold">Email</label>
//                 <div className="input-group">
//                   <span className="input-group-text bg-light"><FaEnvelope className="text-primary"/></span>
//                   <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
//                 </div>
//               </div>
//             </div>

//             <div className="mb-3">
//               <label className="form-label fw-semibold">Phone Number</label>
//               <div className="input-group">
//                 <span className="input-group-text bg-light"><FaPhone className="text-primary"/></span>
//                 <input type="text" name="number" className="form-control" value={formData.number} onChange={handleChange} required />
//               </div>
//             </div>

//             <div className="mb-4">
//               <label className="form-label fw-semibold">Description</label>
//               <div className="input-group">
//                 <span className="input-group-text bg-light align-items-start pt-2"><FaPen className="text-primary"/></span>
//                 <textarea name="description" className="form-control" rows="4" value={formData.description} onChange={handleChange} required></textarea>
//               </div>
//             </div>

//             <button type="submit" className="btn btn-primary w-100 py-3 fw-bold shadow-sm" disabled={loading}>
//               {loading ? "Sending..." : <><FaPaperPlane className="me-2"/> Send Message</>}
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ContactUs;



import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaUser, FaEnvelope, FaPhone, FaPen, FaPaperPlane } from "react-icons/fa";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    axios.post("http://127.0.0.1:8000/api/contact/", formData)
      .then((res) => {
        setLoading(false);
        setFormData({ name: "", email: "", number: "", description: "" });

        Swal.fire({
          title: "Message Sent!",
          text: "Thank you for reaching out. We will get back to you soon!",
          icon: "success",
          confirmButtonColor: "#ff9933",
          timer: 3000
        });
      })
      .catch((err) => {
        setLoading(false);
        
        Swal.fire({
          title: "Oops...",
          text: "Something went wrong! Please check your connection.",
          icon: "error",
          confirmButtonColor: "#dc3545",
        });
      });
  };

  return (
    <section 
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5rem 0',
        overflow: 'hidden'
      }}
    >
      {/* Background Image */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: 1
        }}
      ></div>
      
      {/* Overlay */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(3px)',
          zIndex: 2
        }}
      ></div>

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="row g-4 align-items-stretch">
              
              {/* Left Side - Contact Info */}
              <div className="col-lg-5">
                <div 
                  style={{
                    background: 'rgba(255, 153, 51, 0.95)',
                    borderRadius: '24px',
                    padding: '3rem 2.5rem',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <h2 
                      style={{
                        color: 'white',
                        fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                        fontWeight: 'bold',
                        marginBottom: '1rem'
                      }}
                    >
                      Get in Touch
                    </h2>
                    <p 
                      style={{
                        color: 'rgba(255, 255, 255, 0.95)',
                        fontSize: '1.1rem',
                        lineHeight: '1.6',
                        marginBottom: '3rem'
                      }}
                    >
                      Ready to embark on your next adventure? We're here to help plan your perfect journey. Reach out to us and let's create unforgettable memories together.
                    </p>

                    <div style={{ marginBottom: '2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div 
                          style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: '50%',
                            width: '50px',
                            height: '50px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: '1rem'
                          }}
                        >
                          <FaPhone style={{ color: 'white', fontSize: '1.2rem' }} />
                        </div>
                        <div>
                          <p style={{ color: 'rgba(255, 255, 255, 0.9)', margin: 0, fontWeight: '600' }}>Phone</p>
                          <p style={{ color: 'white', margin: 0, fontSize: '1.1rem' }}>+91 123 456 7890</p>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div 
                          style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: '50%',
                            width: '50px',
                            height: '50px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: '1rem'
                          }}
                        >
                          <FaEnvelope style={{ color: 'white', fontSize: '1.2rem' }} />
                        </div>
                        <div>
                          <p style={{ color: 'rgba(255, 255, 255, 0.9)', margin: 0, fontWeight: '600' }}>Email</p>
                          <p style={{ color: 'white', margin: 0, fontSize: '1.1rem' }}>info@travelwithus.com</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div 
                    style={{
                      borderTop: '1px solid rgba(255, 255, 255, 0.3)',
                      paddingTop: '1.5rem',
                      marginTop: '2rem'
                    }}
                  >
                    <p style={{ color: 'rgba(255, 255, 255, 0.95)', fontSize: '0.95rem', margin: 0 }}>
                      We respond to all inquiries within 24 hours
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side - Contact Form */}
              <div className="col-lg-7">
                <div 
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '24px',
                    padding: '3rem 2.5rem',
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  <h3 
                    style={{
                      fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                      fontWeight: 'bold',
                      marginBottom: '0.5rem',
                      color: '#2c3e50'
                    }}
                  >
                    Send us a Message
                  </h3>
                  <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
                    Fill out the form below and we'll get back to you shortly
                  </p>

                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label 
                          className="form-label" 
                          style={{ fontWeight: '600', color: '#2c3e50', marginBottom: '0.5rem' }}
                        >
                          Full Name
                        </label>
                        <div className="input-group">
                          <span 
                            className="input-group-text" 
                            style={{ 
                              background: '#f8f9fa', 
                              border: '2px solid #e9ecef',
                              borderRight: 'none'
                            }}
                          >
                            <FaUser style={{ color: '#ff9933' }} />
                          </span>
                          <input 
                            type="text" 
                            name="name" 
                            className="form-control" 
                            style={{ 
                              border: '2px solid #e9ecef',
                              borderLeft: 'none',
                              padding: '0.75rem'
                            }}
                            placeholder="John Doe"
                            value={formData.name} 
                            onChange={handleChange} 
                            required 
                          />
                        </div>
                      </div>

                      <div className="col-md-6 mb-3">
                        <label 
                          className="form-label" 
                          style={{ fontWeight: '600', color: '#2c3e50', marginBottom: '0.5rem' }}
                        >
                          Email Address
                        </label>
                        <div className="input-group">
                          <span 
                            className="input-group-text" 
                            style={{ 
                              background: '#f8f9fa', 
                              border: '2px solid #e9ecef',
                              borderRight: 'none'
                            }}
                          >
                            <FaEnvelope style={{ color: '#ff9933' }} />
                          </span>
                          <input 
                            type="email" 
                            name="email" 
                            className="form-control" 
                            style={{ 
                              border: '2px solid #e9ecef',
                              borderLeft: 'none',
                              padding: '0.75rem'
                            }}
                            placeholder="john@example.com"
                            value={formData.email} 
                            onChange={handleChange} 
                            required 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label 
                        className="form-label" 
                        style={{ fontWeight: '600', color: '#2c3e50', marginBottom: '0.5rem' }}
                      >
                        Phone Number
                      </label>
                      <div className="input-group">
                        <span 
                          className="input-group-text" 
                          style={{ 
                            background: '#f8f9fa', 
                            border: '2px solid #e9ecef',
                            borderRight: 'none'
                          }}
                        >
                          <FaPhone style={{ color: '#ff9933' }} />
                        </span>
                        <input 
                          type="text" 
                          name="number" 
                          className="form-control" 
                          style={{ 
                            border: '2px solid #e9ecef',
                            borderLeft: 'none',
                            padding: '0.75rem'
                          }}
                          placeholder="+91 123 456 7890"
                          value={formData.number} 
                          onChange={handleChange} 
                          required 
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label 
                        className="form-label" 
                        style={{ fontWeight: '600', color: '#2c3e50', marginBottom: '0.5rem' }}
                      >
                        Your Message
                      </label>
                      <div className="input-group">
                        <span 
                          className="input-group-text align-items-start pt-3" 
                          style={{ 
                            background: '#f8f9fa', 
                            border: '2px solid #e9ecef',
                            borderRight: 'none'
                          }}
                        >
                          <FaPen style={{ color: '#ff9933' }} />
                        </span>
                        <textarea 
                          name="description" 
                          className="form-control" 
                          rows="5" 
                          style={{ 
                            border: '2px solid #e9ecef',
                            borderLeft: 'none',
                            padding: '0.75rem'
                          }}
                          placeholder="Tell us about your travel plans..."
                          value={formData.description} 
                          onChange={handleChange} 
                          required
                        ></textarea>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="btn w-100 py-3 fw-bold shadow-sm" 
                      style={{
                        background: 'linear-gradient(135deg, #ff9933 0%, #ff6b35 100%)',
                        border: 'none',
                        borderRadius: '12px',
                        color: 'white',
                        fontSize: '1.1rem',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(255, 153, 51, 0.4)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '';
                      }}
                      disabled={loading}
                    >
                      {loading ? "Sending..." : <><FaPaperPlane style={{ marginRight: '0.5rem' }} /> Send Message</>}
                    </button>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;