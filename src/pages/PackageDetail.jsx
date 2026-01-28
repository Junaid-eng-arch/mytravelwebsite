// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";

// const PackageDetail = () => {
//   const { id1 } = useParams(); // your route param
//   const [packageData, setPackageData] = useState(null);
//   const [form, setForm] = useState({
//     check_in: "",
//     check_out: "",
//     guests: 1,
//     whatsapp_number: "",
//   });
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // Fetch package details
//   useEffect(() => {
//     axios
//       .get(`http://127.0.0.1:8000/api/packages/${id1}/`)
//       .then((res) => setPackageData(res.data))
//       .catch((err) => console.error(err));
//   }, [id1]);

//   // Handle form changes
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // Handle form submit
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     // ✅ Validation
//     if (!form.check_in || !form.check_out) {
//       setError("Please select both check-in and check-out dates");
//       return;
//     }

//     if (new Date(form.check_in) > new Date(form.check_out)) {
//       setError("Check-in cannot be after check-out");
//       return;
//     }

//     if (!form.whatsapp_number.match(/^\+?\d{10,15}$/)) {
//       setError("Enter a valid WhatsApp number (with country code)");
//       return;
//     }

//     if (form.guests < 1) {
//       setError("Number of guests must be at least 1");
//       return;
//     }

//     // ✅ Check if user is logged in
//     const token = localStorage.getItem("access_token");
//     if (!token) {
//       setError("You must be logged in to book this package");
//       return;
//     }

//     // ✅ Submit booking to backend
//     axios
//       .post(
//         "http://127.0.0.1:8000/api/book/", // your Django booking endpoint
//         {
//           package: id1, // include package ID in request body
//           check_in: form.check_in,
//           check_out: form.check_out,
//           guests: form.guests,
//           whatsapp_number: form.whatsapp_number,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       )
//       .then((res) => {
//         setSuccess("Booking request sent! Waiting for admin approval.");
//         setForm({
//           check_in: "",
//           check_out: "",
//           guests: 1,
//           whatsapp_number: "",
//         });
//       })
//       .catch((err) => {
//         console.error(err);
//         setError("Booking failed. Please try again.");
//       });
//   };

//   if (!packageData) return <p>Loading...</p>;

//   return (
//     <div className="container my-4">
//       <h2>{packageData.title}</h2>
//       <img
//         src={packageData.image}
//         alt={packageData.title}
//         className="img-fluid my-3"
//       />
//       <p>{packageData.description}</p>

//       <h4>Book This Package</h4>

//       {error && <div className="alert alert-danger">{error}</div>}
//       {success && <div className="alert alert-success">{success}</div>}

//       <form onSubmit={handleSubmit}>
//         <div className="mb-3">
//           <label>Check-in</label>
//           <input
//             type="date"
//             name="check_in"
//             value={form.check_in}
//             onChange={handleChange}
//             className="form-control"
//           />
//         </div>

//         <div className="mb-3">
//           <label>Check-out</label>
//           <input
//             type="date"
//             name="check_out"
//             value={form.check_out}
//             onChange={handleChange}
//             className="form-control"
//           />
//         </div>

//         <div className="mb-3">
//           <label>Number of Guests</label>
//           <input
//             type="number"
//             min="1"
//             name="guests"
//             value={form.guests}
//             onChange={handleChange}
//             className="form-control"
//           />
//         </div>

//         <div className="mb-3">
//           <label>WhatsApp Number</label>
//           <input
//             type="tel"
//             name="whatsapp_number"
//             value={form.whatsapp_number}
//             onChange={handleChange}
//             className="form-control"
//             placeholder="+91xxxxxxxxxx"
//           />
//         </div>

//         <button type="submit" className="btn btn-primary">
//           Book Now
//         </button>
//       </form>
//     </div>
//   );
// };

// export default PackageDetail;


import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const PackageDetail = () => {
  const { id1 } = useParams(); // package ID from route
  const navigate = useNavigate();

  const [packageData, setPackageData] = useState(null);
  const [form, setForm] = useState({
    check_in: "",
    check_out: "",
    guests: 1,
    whatsapp_number: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // -----------------------
  // 1️⃣ Check JWT token & redirect if not logged in or expired
  // -----------------------
  useEffect(() => {
    const token = localStorage.getItem("access"); // make sure this matches your login key
    if (!token) {
      navigate("/login");
      return;
    }

    // Check if token expired
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      if (Date.now() >= payload.exp * 1000) {
        // Token expired
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        navigate("/login");
      }
    } catch (err) {
      // Invalid token
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      navigate("/login");
    }
  }, [navigate]);

  // -----------------------
  // 2️⃣ Fetch package details
  // -----------------------
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/packages/${id1}/`)
      .then((res) => setPackageData(res.data))
      .catch((err) => setError("Failed to load package details"));
  }, [id1]);

  // -----------------------
  // 3️⃣ Handle input changes
  // -----------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // -----------------------
  // 4️⃣ Handle booking submission
  // -----------------------
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Frontend validation
    if (!form.check_in || !form.check_out) {
      setError("Please select both check-in and check-out dates");
      return;
    }

    if (new Date(form.check_in) > new Date(form.check_out)) {
      setError("Check-in cannot be after check-out");
      return;
    }

    if (!form.whatsapp_number.match(/^\+?\d{10,15}$/)) {
      setError("Enter a valid WhatsApp number (with country code)");
      return;
    }

    if (form.guests < 1) {
      setError("Number of guests must be at least 1");
      return;
    }

    // Get token
    const token = localStorage.getItem("access");
    if (!token) {
      setError("You must be logged in to book this package");
      navigate("/login");
      return;
    }

    // Submit booking
    axios
      .post(
        `http://127.0.0.1:8000/api/book/${id1}/`, // ✅ Correct URL with package ID
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => {
        setSuccess("Booking request sent! Waiting for admin approval.");
        setForm({
          check_in: "",
          check_out: "",
          guests: 1,
          whatsapp_number: "",
        });
      })
      .catch((err) => {
        console.error(err.response || err.message);
        if (err.response && err.response.status === 401) {
          // Token expired → redirect to login
          setError("Session expired. Please login again.");
          localStorage.removeItem("access");
          localStorage.removeItem("refresh");
          navigate("/login");
        } else {
          setError(
            err.response?.data?.non_field_errors?.[0] ||
              err.response?.data ||
              "Booking failed. Please try again."
          );
        }
      });
  };

  // -----------------------
  // 5️⃣ Render
  // -----------------------
  if (!packageData) return <p>Loading package details...</p>;

  return (
    <div className="container my-4">
      {/* Package Info */}
      <h2>{packageData.title}</h2>
      <img
        src={packageData.image}
        alt={packageData.title}
        className="img-fluid my-3"
      />
      <p>{packageData.description}</p>

      {/* Booking Form */}
      <h4>Book This Package</h4>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Check-in</label>
          <input
            type="date"
            name="check_in"
            value={form.check_in}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label>Check-out</label>
          <input
            type="date"
            name="check_out"
            value={form.check_out}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label>Number of Guests</label>
          <input
            type="number"
            min="1"
            name="guests"
            value={form.guests}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label>WhatsApp Number</label>
          <input
            type="tel"
            name="whatsapp_number"
            value={form.whatsapp_number}
            onChange={handleChange}
            className="form-control"
            placeholder="+91xxxxxxxxxx"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Book Now
        </button>
      </form>
    </div>
  );
};

export default PackageDetail;

