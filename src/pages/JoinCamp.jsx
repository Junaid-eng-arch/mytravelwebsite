// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";

// const JoinCamp = () => {
//   const { id } = useParams(); // camp id from URL
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     mobile: "",
//     location: ""
//   });

//   // Check token on component mount
//   useEffect(() => {
//     const token = localStorage.getItem("access");
//     if (!token) {
//       alert("Please login first to join the camp!");
//       navigate("/login"); // redirect to login page
//     }
//   }, [navigate]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const submitForm = async (e) => {
//     e.preventDefault();

//     const token = localStorage.getItem("access");
//     if (!token) {
//       alert("Login required!");
//       navigate("/login");
//       return;
//     }

//     try {
//       await axios.post(
//         `http://127.0.0.1:8000/api/join-camp/${id}/`,
//         form,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json"
//           }
//         }
//       );
//       alert("Successfully joined the camp!");
//       // Optional: redirect to another page
//       navigate("/my-camps");
//     } catch (err) {
//       console.error(err);
//       if (err.response && err.response.status === 401) {
//         alert("Unauthorized! Please login again.");
//         navigate("/login");
//       } else {
//         alert("Failed to join camp. Please try again.");
//       }
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h2>Join Camp</h2>
//       <form onSubmit={submitForm}>
//         <input
//           name="name"
//           placeholder="Name"
//           className="form-control mb-2"
//           onChange={handleChange}
//           value={form.name}
//           required
//         />

//         <input
//           name="mobile"
//           placeholder="Mobile Number"
//           className="form-control mb-2"
//           onChange={handleChange}
//           value={form.mobile}
//           required
//         />

//         <input
//           name="location"
//           placeholder="Location"
//           className="form-control mb-2"
//           onChange={handleChange}
//           value={form.location}
//           required
//         />

//         <button type="submit" className="btn btn-success">
//           Join Now
//         </button>
//       </form>
//     </div>
//   );
// };

// export default JoinCamp;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const JoinCamp = () => {
  const { id } = useParams(); // camp id from URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    location: ""
  });

  // Check token on component mount
  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) {
      alert("Please login first to join the camp!");
      navigate("/login"); // redirect to login page
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access");
    if (!token) {
      alert("Login required!");
      navigate("/login");
      return;
    }

    try {
      await axios.post(
        `http://127.0.0.1:8000/api/join-camp/${id}/`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );
      alert("Successfully joined the camp!");
      navigate("/my-camps"); // redirect to MyCamps page
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) {
        alert("Unauthorized! Please login again.");
        navigate("/login");
      } else {
        alert("Failed to join camp. Please try again.");
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Join Camp</h2>
      <form onSubmit={submitForm}>
        <input
          name="name"
          placeholder="Name"
          className="form-control mb-2"
          onChange={handleChange}
          value={form.name}
          required
        />

        <input
          name="mobile"
          placeholder="Mobile Number"
          className="form-control mb-2"
          onChange={handleChange}
          value={form.mobile}
          required
        />

        <input
          name="location"
          placeholder="Location"
          className="form-control mb-2"
          onChange={handleChange}
          value={form.location}
          required
        />

        <button type="submit" className="btn btn-success">
          Join Now
        </button>
      </form>
    </div>
  );
};

export default JoinCamp;

