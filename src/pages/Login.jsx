// import axios from "axios";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ username: "", password: "" });
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {
//     setError("");
//     axios.post("http://127.0.0.1:8000/api/login/", form)
//       .then(res => {
//         // Save JWT token in localStorage
//         localStorage.setItem("access", res.data.access);
//         localStorage.setItem("refresh", res.data.refresh);
//         alert("Login successful");
//         navigate("/");  // redirect to home
//       })
//       .catch(err => {
//         setError("Invalid username or password");
//       });
//   };

//   return (
//     <div className="container mt-5" style={{ maxWidth: "400px" }}>
//       <h3 className="mb-3">Login</h3>

//       {error && <div className="alert alert-danger">{error}</div>}

//       <input
//         className="form-control mb-2"
//         name="username"
//         placeholder="Username"
//         onChange={handleChange}
//       />

//       <input
//         className="form-control mb-3"
//         name="password"
//         type="password"
//         placeholder="Password"
//         onChange={handleChange}
//       />

//       <button className="btn btn-primary w-100" onClick={handleSubmit}>
//         Login
//       </button>
//     </div>
//   );
// };

// export default Login;


// import axios from "axios";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ username: "", password: "" });
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {
//     setError("");
//     axios.post("http://127.0.0.1:8000/api/login/", form)
//       .then(res => {
//         // Save Tokens
//         localStorage.setItem("access", res.data.access);
//         localStorage.setItem("refresh", res.data.refresh);
        
//         // Save Username for the Navbar
//         localStorage.setItem("username", form.username); 

//         alert("Login successful");
//         navigate("/");  // Redirect to home
//         window.location.reload(); // Force reload to update Navbar state
//       })
//       .catch(err => {
//         setError("Invalid username or password");
//       });
//   };

//   return (
//     <div className="container mt-5" style={{ maxWidth: "400px" }}>
//       <h3 className="mb-3">Login</h3>
//       {error && <div className="alert alert-danger">{error}</div>}
//       <input
//         className="form-control mb-2"
//         name="username"
//         placeholder="Username"
//         onChange={handleChange}
//       />
//       <input
//         className="form-control mb-3"
//         name="password"
//         type="password"
//         placeholder="Password"
//         onChange={handleChange}
//       />
//       <button className="btn btn-primary w-100" onClick={handleSubmit}>
//         Login
//       </button>
//     </div>
//   );
// };

// export default Login;


import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setError("");
    setLoading(true);
    axios.post("http://127.0.0.1:8000/api/login/", form)
      .then(res => {
        localStorage.setItem("access", res.data.access);
        localStorage.setItem("refresh", res.data.refresh);
        localStorage.setItem("username", form.username); 

        alert("Login successful");
        navigate("/");  
        window.location.reload(); 
      })
      .catch(err => {
        setLoading(false);
        setError("Invalid username or password");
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

        /* Sidebar Branding */
        .auth-sidebar {
          flex: 1.2;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 80px;
          color: var(--white);
        }

        .brand-icon { font-size: 3rem; margin-bottom: 24px; }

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
          max-width: 450px;
        }

        /* Form Section */
        .auth-form-section {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }

        .form-card {
          width: 100%;
          max-width: 400px;
          background: var(--white);
          padding: 40px;
          border-radius: 16px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .form-header { margin-bottom: 32px; }
        .form-header h2 { font-size: 1.875rem; font-weight: 700; color: var(--text-main); margin-bottom: 8px; }
        
        .alert-error {
          background: #fef2f2;
          color: #b91c1c;
          padding: 12px;
          border-radius: 8px;
          font-size: 0.875rem;
          margin-bottom: 20px;
          border: 1px solid #fee2e2;
        }

        .input-group { margin-bottom: 20px; }
        .input-group label { display: block; font-size: 0.875rem; font-weight: 600; color: var(--text-main); margin-bottom: 6px; }
        
        .input-field {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.2s;
        }

        .input-field:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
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
        .btn-submit:disabled { opacity: 0.7; }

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
          .auth-form-section { background: white; }
          .form-card { box-shadow: none; }
        }
      `}</style>

      <div className="auth-sidebar">
        <div className="brand-icon">🌲</div>
        <h1>Welcome Back, Explorer.</h1>
        <p>Log in to access your saved forest trails, ecotourism bookings, and community reviews.</p>
      </div>

      <div className="auth-form-section">
        <div className="form-card">
          <div className="form-header">
            <h2>Login</h2>
            <p>Enter your credentials to continue</p>
          </div>

          {error && <div className="alert-error">⚠️ {error}</div>}

          <div className="input-group">
            <label>Username</label>
            <input
              className="input-field"
              name="username"
              placeholder="Your username"
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              className="input-field"
              name="password"
              type="password"
              placeholder="••••••••"
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <button 
            className="btn-submit" 
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Authenticating..." : "Login"}
          </button>

          <div className="footer-link">
            Don't have an account? <a href="/register">Create one</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
