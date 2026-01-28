// import axios from "axios";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Register = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     password: ""
//   });
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     if (errors[e.target.name]) {
//       setErrors({ ...errors, [e.target.name]: "" });
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
    
//     if (!form.username.trim()) {
//       newErrors.username = "Username is required";
//     } else if (form.username.length < 3) {
//       newErrors.username = "Username must be at least 3 characters";
//     }
    
//     if (!form.email.trim()) {
//       newErrors.email = "Email is required";
//     } else if (!/\S+@\S+\.\S+/.test(form.email)) {
//       newErrors.email = "Please enter a valid email";
//     }
    
//     if (!form.password) {
//       newErrors.password = "Password is required";
//     } else if (form.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     if (!validateForm()) return;
    
//     setLoading(true);
//     axios.post("http://127.0.0.1:8000/api/register/", form)
//       .then(() => {
//         alert("Registered successfully! Please log in.");
//         navigate("/login");
//       })
//       .catch(err => {
//         setLoading(false);
//         alert(err.response?.data?.error || "Registration failed. Please try again.");
//       });
//   };

//   return (
//     <div className="register-wrapper">
//       <style>{`
//         .register-wrapper {
//           min-height: 100vh;
//           display: flex;
//           background: #f0f2f5;
//           font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
//         }

//         .register-left {
//           flex: 1;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 3rem;
//           position: relative;
//           overflow: hidden;
//         }

//         .register-left::before {
//           content: '';
//           position: absolute;
//           width: 500px;
//           height: 500px;
//           background: rgba(255, 255, 255, 0.1);
//           border-radius: 50%;
//           top: -200px;
//           left: -200px;
//         }

//         .register-left::after {
//           content: '';
//           position: absolute;
//           width: 400px;
//           height: 400px;
//           background: rgba(255, 255, 255, 0.1);
//           border-radius: 50%;
//           bottom: -150px;
//           right: -150px;
//         }

//         .register-left-content {
//           position: relative;
//           z-index: 1;
//           color: white;
//           max-width: 500px;
//           text-align: center;
//         }

//         .register-logo {
//           font-size: 4rem;
//           margin-bottom: 2rem;
//           animation: float 3s ease-in-out infinite;
//         }

//         @keyframes float {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-20px); }
//         }

//         .register-left h1 {
//           font-size: 3rem;
//           font-weight: 700;
//           margin-bottom: 1rem;
//           text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
//         }

//         .register-left p {
//           font-size: 1.2rem;
//           opacity: 0.95;
//           line-height: 1.6;
//         }

//         .register-right {
//           flex: 1;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 3rem;
//         }

//         .register-form-container {
//           background: white;
//           border-radius: 20px;
//           padding: 3rem;
//           width: 100%;
//           max-width: 480px;
//           box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
//         }

//         .register-form-header {
//           margin-bottom: 2.5rem;
//         }

//         .register-form-title {
//           font-size: 2rem;
//           font-weight: 700;
//           color: #1a1a2e;
//           margin-bottom: 0.5rem;
//         }

//         .register-form-subtitle {
//           color: #6c757d;
//           font-size: 1rem;
//         }

//         .input-group {
//           margin-bottom: 1.5rem;
//         }

//         .input-label {
//           display: block;
//           margin-bottom: 0.5rem;
//           color: #1a1a2e;
//           font-weight: 600;
//           font-size: 0.9rem;
//         }

//         .input-wrapper {
//           position: relative;
//         }

//         .input-field {
//           width: 100%;
//           padding: 0.875rem 1rem;
//           border: 2px solid #e0e0e0;
//           border-radius: 10px;
//           font-size: 1rem;
//           transition: all 0.3s ease;
//           background: #fafafa;
//         }

//         .input-field:focus {
//           outline: none;
//           border-color: #667eea;
//           background: white;
//           box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
//         }

//         .input-field.error {
//           border-color: #dc3545;
//           background: #fff5f5;
//         }

//         .password-toggle {
//           position: absolute;
//           right: 1rem;
//           top: 50%;
//           transform: translateY(-50%);
//           background: none;
//           border: none;
//           color: #6c757d;
//           cursor: pointer;
//           font-size: 1.2rem;
//           padding: 0.25rem;
//           transition: color 0.3s ease;
//         }

//         .password-toggle:hover {
//           color: #667eea;
//         }

//         .error-text {
//           color: #dc3545;
//           font-size: 0.85rem;
//           margin-top: 0.5rem;
//           display: flex;
//           align-items: center;
//           gap: 0.25rem;
//         }

//         .submit-button {
//           width: 100%;
//           padding: 1rem;
//           border: none;
//           border-radius: 10px;
//           font-size: 1.05rem;
//           font-weight: 600;
//           color: white;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           cursor: pointer;
//           transition: all 0.3s ease;
//           margin-top: 0.5rem;
//         }

//         .submit-button:hover:not(:disabled) {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
//         }

//         .submit-button:disabled {
//           opacity: 0.6;
//           cursor: not-allowed;
//         }

//         .loading-spinner {
//           display: inline-block;
//           width: 18px;
//           height: 18px;
//           border: 3px solid rgba(255, 255, 255, 0.3);
//           border-top-color: white;
//           border-radius: 50%;
//           animation: spin 0.8s linear infinite;
//         }

//         @keyframes spin {
//           to { transform: rotate(360deg); }
//         }

//         .divider {
//           display: flex;
//           align-items: center;
//           text-align: center;
//           margin: 1.5rem 0;
//           color: #6c757d;
//           font-size: 0.9rem;
//         }

//         .divider::before,
//         .divider::after {
//           content: '';
//           flex: 1;
//           border-bottom: 1px solid #e0e0e0;
//         }

//         .divider span {
//           padding: 0 1rem;
//         }

//         .login-text {
//           text-align: center;
//           color: #6c757d;
//           font-size: 0.95rem;
//         }

//         .login-text a {
//           color: #667eea;
//           font-weight: 600;
//           text-decoration: none;
//           transition: color 0.3s ease;
//         }

//         .login-text a:hover {
//           color: #764ba2;
//           text-decoration: underline;
//         }

//         .features-list {
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 1.5rem;
//           margin-top: 3rem;
//         }

//         .feature-item {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//           color: white;
//         }

//         .feature-icon {
//           font-size: 2rem;
//         }

//         .feature-text {
//           font-size: 0.95rem;
//           opacity: 0.95;
//         }

//         @media (max-width: 992px) {
//           .register-wrapper {
//             flex-direction: column;
//           }

//           .register-left {
//             min-height: 40vh;
//           }

//           .register-left h1 {
//             font-size: 2rem;
//           }

//           .register-left p {
//             font-size: 1rem;
//           }

//           .features-list {
//             grid-template-columns: 1fr;
//             gap: 1rem;
//           }

//           .register-form-container {
//             padding: 2rem;
//           }
//         }

//         @media (max-width: 576px) {
//           .register-right {
//             padding: 1.5rem;
//           }

//           .register-form-container {
//             padding: 1.5rem;
//           }

//           .register-form-title {
//             font-size: 1.75rem;
//           }
//         }
//       `}</style>

//       <div className="register-left">
//         <div className="register-left-content">
//           <div className="register-logo">🌍</div>
//           <h1>Welcome to Places</h1>
//           <p>Discover amazing destinations, share your experiences, and connect with fellow travelers around the world.</p>
          
//           <div className="features-list">
//             <div className="feature-item">
//               <span className="feature-icon">🗺️</span>
//               <span className="feature-text">Explore Places</span>
//             </div>
//             <div className="feature-item">
//               <span className="feature-icon">📸</span>
//               <span className="feature-text">Share Moments</span>
//             </div>
//             <div className="feature-item">
//               <span className="feature-icon">⭐</span>
//               <span className="feature-text">Save Favorites</span>
//             </div>
//             <div className="feature-item">
//               <span className="feature-icon">🤝</span>
//               <span className="feature-text">Join Community</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="register-right">
//         <div className="register-form-container">
//           <div className="register-form-header">
//             <h2 className="register-form-title">Create Account</h2>
//             <p className="register-form-subtitle">Start your journey with us today</p>
//           </div>

//           <div>
//             <div className="input-group">
//               <label className="input-label">Username</label>
//               <input
//                 className={`input-field ${errors.username ? 'error' : ''}`}
//                 name="username"
//                 placeholder="Choose a username"
//                 value={form.username}
//                 onChange={handleChange}
//                 disabled={loading}
//               />
//               {errors.username && (
//                 <div className="error-text">⚠️ {errors.username}</div>
//               )}
//             </div>

//             <div className="input-group">
//               <label className="input-label">Email Address</label>
//               <input
//                 className={`input-field ${errors.email ? 'error' : ''}`}
//                 name="email"
//                 placeholder="Enter your email"
//                 type="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 disabled={loading}
//               />
//               {errors.email && (
//                 <div className="error-text">⚠️ {errors.email}</div>
//               )}
//             </div>

//             <div className="input-group">
//               <label className="input-label">Password</label>
//               <div className="input-wrapper">
//                 <input
//                   className={`input-field ${errors.password ? 'error' : ''}`}
//                   name="password"
//                   placeholder="Create a strong password"
//                   type={showPassword ? "text" : "password"}
//                   value={form.password}
//                   onChange={handleChange}
//                   disabled={loading}
//                 />
//                 <button
//                   type="button"
//                   className="password-toggle"
//                   onClick={() => setShowPassword(!showPassword)}
//                 >
//                   {showPassword ? '👁️' : '👁️‍🗨️'}
//                 </button>
//               </div>
//               {errors.password && (
//                 <div className="error-text">⚠️ {errors.password}</div>
//               )}
//             </div>

//             <button
//               className="submit-button"
//               onClick={handleSubmit}
//               disabled={loading}
//             >
//               {loading ? (
//                 <>
//                   <span className="loading-spinner"></span>
//                   <span style={{ marginLeft: '0.5rem' }}>Creating Account...</span>
//                 </>
//               ) : (
//                 'Create Account'
//               )}
//             </button>
//           </div>

//           <div className="divider">
//             <span>or</span>
//           </div>

//           <div className="login-text">
//             Already have an account? <a href="/login">Sign in here</a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;



import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.username.trim()) newErrors.username = "Username is required";
    else if (form.username.length < 3) newErrors.username = "Minimum 3 characters";
    
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email format";
    
    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 6) newErrors.password = "Minimum 6 characters";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    axios.post("http://127.0.0.1:8000/api/register/", form)
      .then(() => {
        alert("Registered successfully!");
        navigate("/login");
      })
      .catch(err => {
        setLoading(false);
        alert(err.response?.data?.error || "Registration failed.");
      });
  };

  return (
    <div className="auth-container">
      <style>{`
        :root {
          --primary: #2563eb;
          --primary-hover: #1d4ed8;
          --bg-soft: #f8fafc;
          --text-main: #0f172a;
          --text-muted: #64748b;
          --white: #ffffff;
        }

        .auth-container {
          display: flex;
          min-height: 100vh;
          background-color: var(--bg-soft);
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
        }

        /* Left Branding Section */
        .auth-sidebar {
          flex: 1.2;
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 80px;
          color: var(--white);
        }

        .brand-icon {
          font-size: 3rem;
          margin-bottom: 24px;
        }

        .auth-sidebar h1 {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 24px;
          letter-spacing: -0.02em;
        }

        .auth-sidebar p {
          font-size: 1.25rem;
          color: #94a3b8;
          line-height: 1.6;
          max-width: 480px;
        }

        /* Right Form Section */
        .auth-form-section {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }

        .form-card {
          width: 100%;
          max-width: 420px;
          background: var(--white);
          padding: 40px;
          border-radius: 16px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .form-header { margin-bottom: 32px; }
        .form-header h2 { font-size: 1.875rem; font-weight: 700; color: var(--text-main); margin-bottom: 8px; }
        .form-header p { color: var(--text-muted); font-size: 0.95rem; }

        .input-group { margin-bottom: 20px; }
        .input-group label { display: block; font-size: 0.875rem; font-weight: 600; color: var(--text-main); margin-bottom: 6px; }
        
        .input-wrapper { position: relative; }
        .input-field {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.2s;
          background: #ffffff;
        }

        .input-field:focus {
          outline: none;
          border-color: var(--primary);
          ring: 2px solid #bfdbfe;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
        }

        .input-field.error { border-color: #ef4444; }

        .error-msg { color: #ef4444; font-size: 0.8rem; margin-top: 5px; font-weight: 500; }

        .password-toggle {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 1.1rem;
        }

        .btn-submit {
          width: 100%;
          padding: 12px;
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
          margin-top: 10px;
        }

        .btn-submit:hover { background: var(--primary-hover); }
        .btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }

        .footer-link {
          text-align: center;
          margin-top: 24px;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .footer-link a {
          color: var(--primary);
          text-decoration: none;
          font-weight: 600;
        }

        @media (max-width: 1024px) {
          .auth-sidebar { display: none; }
          .auth-container { background: white; }
          .form-card { box-shadow: none; padding: 20px; }
        }
      `}</style>

      <div className="auth-sidebar">
        <div className="brand-icon">🌏</div>
        <h1>Discover the World Safely.</h1>
        <p>Join thousands of travelers exploring Kerala's hidden gems. Create an account to unlock exclusive ecotourism packages.</p>
      </div>

      <div className="auth-form-section">
        <div className="form-card">
          <div className="form-header">
            <h2>Create Account</h2>
            <p>Enter your details to get started</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Username</label>
              <input
                className={`input-field ${errors.username ? 'error' : ''}`}
                name="username"
                type="text"
                placeholder="johndoe"
                value={form.username}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.username && <div className="error-msg">{errors.username}</div>}
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <input
                className={`input-field ${errors.email ? 'error' : ''}`}
                name="email"
                type="email"
                placeholder="name@company.com"
                value={form.email}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.email && <div className="error-msg">{errors.email}</div>}
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-wrapper">
                <input
                  className={`input-field ${errors.password ? 'error' : ''}`}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  disabled={loading}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '✕' : '👁'}
                </button>
              </div>
              {errors.password && <div className="error-msg">{errors.password}</div>}
            </div>

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Processing..." : "Register"}
            </button>
          </form>

          <div className="footer-link">
            Already have an account? <a href="/login">Log in</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;