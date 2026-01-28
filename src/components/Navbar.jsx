// // // import React from "react";
// // // import { Navbar, Nav, Container } from "react-bootstrap";
// // // import { Link } from "react-router-dom"; // React Router DOM Link
// // // import logo from "../assets/logo.png";     // Your PNG logo

// // // const NavBar = () => {
// // //   return (
// // //     <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm">
// // //       <Container>
// // //         {/* Brand / Logo */}
// // //         <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
// // //           <img
// // //             src={logo}
// // //             alt="Travela Logo"
// // //             style={{ height: "40px", marginRight: "10px" }}
// // //           />
// // //           Travela
// // //         </Navbar.Brand>

// // //         {/* Hamburger menu for mobile */}
// // //         <Navbar.Toggle aria-controls="basic-navbar-nav" />
// // //         <Navbar.Collapse id="basic-navbar-nav">
// // //           <Nav className="ms-auto">
// // //             <Nav.Link as={Link} to="/places">Places</Nav.Link>
// // //             <Nav.Link as={Link} to="/packages">Packages</Nav.Link>
// // //             <Nav.Link as={Link} to="/about">About</Nav.Link>
// // //             <Nav.Link as={Link} to="/gallery">Gallery</Nav.Link>
// // //             <Nav.Link as={Link} to="/register">Register</Nav.Link>
// // //             <Nav.Link as={Link} to="/login">Login</Nav.Link>
// // //           </Nav>
// // //         </Navbar.Collapse>
// // //       </Container>
// // //     </Navbar>
// // //   );
// // // };

// // // export default NavBar;



// // import React from "react";
// // import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
// // import { Link, useNavigate } from "react-router-dom";
// // import logo from "../assets/logo.png";

// // const NavBar = () => {
// //   const navigate = useNavigate();

// //   // Get username from localStorage
// //   const username = localStorage.getItem("username");

// //   const handleLogout = () => {
// //     // Clear all auth data
// //     localStorage.removeItem("access");
// //     localStorage.removeItem("refresh");
// //     localStorage.removeItem("username");
    
// //     navigate("/login");
// //     window.location.reload(); // Refresh to update the Navbar UI
// //   };

// //   return (
// //     <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm">
// //       <Container>
// //         {/* Brand / Logo */}
// //         <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
// //           <img
// //             src={logo}
// //             alt="Travela Logo"
// //             style={{ height: "40px", marginRight: "10px" }}
// //           />
// //           Travela
// //         </Navbar.Brand>

// //         {/* Hamburger menu for mobile */}
// //         <Navbar.Toggle aria-controls="basic-navbar-nav" />
// //         <Navbar.Collapse id="basic-navbar-nav">
// //           <Nav className="ms-auto">
// //             <Nav.Link as={Link} to="/places">Places</Nav.Link>
// //             <Nav.Link as={Link} to="/packages">Packages</Nav.Link>
// //             <Nav.Link as={Link} to="/about">About</Nav.Link>
// //             <Nav.Link as={Link} to="/gallery">Gallery</Nav.Link>
// //             <Nav.Link as={Link} to="/bookings">Bookings</Nav.Link>

// //             {/* CONDITIONAL RENDERING */}
// //             {username ? (
// //               <NavDropdown title={`Hi, ${username}`} id="user-dropdown">
// //                 <NavDropdown.Item as={Link} to="/profile">Profile</NavDropdown.Item>
// //                 <NavDropdown.Divider />
// //                 <NavDropdown.Item onClick={handleLogout} className="text-danger">
// //                   Logout
// //                 </NavDropdown.Item>
// //               </NavDropdown>
// //             ) : (
// //               <>
// //                 <Nav.Link as={Link} to="/register">Register</Nav.Link>
// //                 <Nav.Link as={Link} to="/login">Login</Nav.Link>
// //               </>
// //             )}
// //           </Nav>
// //         </Navbar.Collapse>
// //       </Container>
// //     </Navbar>
// //   );
// // };

// // export default NavBar;



// import React from "react";
// import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
// import { Link, useNavigate } from "react-router-dom";
// import { FaHome } from "react-icons/fa";
// import logo from "../assets/logo.png";

// const NavBar = () => {
//   const navigate = useNavigate();
//   const username = localStorage.getItem("username");

//   const handleLogout = () => {
//     localStorage.removeItem("access");
//     localStorage.removeItem("refresh");
//     localStorage.removeItem("username");
//     navigate("/login");
//     window.location.reload();
//   };

//   // --- Styles ---
//   const navBarStyle = {
//     background: "rgba(0, 0, 0, 0.5)",
//     backdropFilter: "blur(10px)",
//     margin: "10px 20px",
//     borderRadius: "15px",
//     padding: "10px 0",
//     border: "1px solid rgba(255, 255, 255, 0.1)"
//   };

//   const stackedLinkStyle = {
//     color: "white",
//     fontSize: "13px",
//     lineHeight: "1.2",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "center",
//     padding: "0 15px",
//     fontWeight: "500",
//     textTransform: "uppercase"
//   };

//   const pillButtonStyle = {
//     border: "1px solid white",
//     borderRadius: "25px",
//     padding: "5px 20px",
//     color: "white",
//     fontSize: "14px",
//     lineHeight: "1.1",
//     textAlign: "center",
//     display: "flex",
//     alignItems: "center",
//     textDecoration: "none"
//   };

//   return (
//     <Navbar expand="lg" sticky="top" style={navBarStyle} variant="dark">
//       <Container fluid className="px-4">
//         {/* Logos */}
//         <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
//           <img src={logo} alt="Logo" style={{ height: "50px" }} />
//         </Navbar.Brand>

//         <Navbar.Toggle aria-controls="basic-navbar-nav" />

//         <Navbar.Collapse id="basic-navbar-nav">
//           <Nav className="mx-auto align-items-center">
//             {/* Home Icon */}
//             <Nav.Link as={Link} to="/" className="px-3">
//               <FaHome size={22} color="white" />
//             </Nav.Link>

//             {/* Menu Links with Stacked Text */}
//             <Nav.Link as={Link} to="/about" style={stackedLinkStyle}>
//               <span>About</span><span>Us</span>
//             </Nav.Link>

//             <Nav.Link as={Link} to="/bookings" style={stackedLinkStyle}>
//               <span>Ecotourism</span><span>Booking</span>
//             </Nav.Link>

//             <Nav.Link as={Link} to="/places" style={stackedLinkStyle}>
//               <span>Destinations</span>
//             </Nav.Link>

//             <Nav.Link as={Link} to="/packages" style={stackedLinkStyle}>
//               <span>Tour</span><span>Packages</span>
//             </Nav.Link>

//             <Nav.Link as={Link} to="/contactus" style={stackedLinkStyle}>
//               <span>Contact</span>
//             </Nav.Link>
//           </Nav>

//           {/* Authentication Logic Section */}
//           <Nav className="align-items-center">
//             {username ? (
//               <NavDropdown 
//                 title={<span style={{color: 'white'}}>Hi, {username}</span>} 
//                 id="user-dropdown"
//                 menuVariant="dark"
//               >
//                 <NavDropdown.Item as={Link} to="/profile">Profile</NavDropdown.Item>
//                 <NavDropdown.Divider />
//                 <NavDropdown.Item onClick={handleLogout} className="text-danger">
//                   Logout
//                 </NavDropdown.Item>
//               </NavDropdown>
//             ) : (
//               <div className="d-flex align-items-center gap-2">
//                 {/* Register Link */}
//                 <Nav.Link as={Link} to="/register" style={{...stackedLinkStyle, padding: '0 10px'}}>
//                   <span>New</span><span>Register</span>
//                 </Nav.Link>
                
//                 {/* Login Pill Button */}
//                 <Link to="/login" style={pillButtonStyle}>
//                   Customer <br /> Login
//                 </Link>
//               </div>
//             )}
//           </Nav>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// };

// export default NavBar;

import React from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import logo from "../assets/logo.png";

const NavBar = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("username");
    navigate("/login");
    window.location.reload();
  };

  // --- Styles ---
  const navBarStyle = {
    background: "rgba(0, 0, 0, 0.5)",
    backdropFilter: "blur(10px)",
    margin: "10px 20px",
    borderRadius: "15px",
    padding: "10px 0",
    border: "1px solid rgba(255, 255, 255, 0.1)"
  };

  const stackedLinkStyle = {
    color: "white",
    fontSize: "13px",
    lineHeight: "1.2",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "0 15px",
    fontWeight: "500",
    textTransform: "uppercase"
  };

  const pillButtonStyle = {
    border: "1px solid white",
    borderRadius: "25px",
    padding: "5px 20px",
    color: "white",
    fontSize: "14px",
    lineHeight: "1.1",
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    textDecoration: "none"
  };

  return (
    <Navbar expand="lg" sticky="top" style={navBarStyle} variant="dark">
      <Container fluid className="px-4">
        {/* Logos */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img src={logo} alt="Logo" style={{ height: "50px" }} />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto align-items-center">
            {/* Home Icon */}
            <Nav.Link as={Link} to="/" className="px-3">
              <FaHome size={22} color="white" />
            </Nav.Link>

            {/* Menu Links */}
            <Nav.Link as={Link} to="/about" style={stackedLinkStyle}>
              <span>About</span><span>Us</span>
            </Nav.Link>
            <Nav.Link as={Link} to="/bookings" style={stackedLinkStyle}>
              <span>Ecotourism</span><span>Booking</span>
            </Nav.Link>
            <Nav.Link as={Link} to="/places" style={stackedLinkStyle}>
              <span>Destinations</span>
            </Nav.Link>
            <Nav.Link as={Link} to="/packages" style={stackedLinkStyle}>
              <span>Tour</span><span>Packages</span>
            </Nav.Link>
            <Nav.Link as={Link} to="/contactus" style={stackedLinkStyle}>
              <span>Contact</span>
            </Nav.Link>
          </Nav>

          {/* Authentication Logic */}
          <Nav className="align-items-center">
            {username ? (
              <NavDropdown 
                title={<span style={{color: 'white'}}>Hi, {username}</span>} 
                id="user-dropdown"
                menuVariant="dark"
              >
                <NavDropdown.Item as={Link} to="/profile">Profile</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/my-camps">My Camps</NavDropdown.Item> {/* NEW */}
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout} className="text-danger">
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <div className="d-flex align-items-center gap-2">
                {/* Register Link */}
                <Nav.Link as={Link} to="/register" style={{...stackedLinkStyle, padding: '0 10px'}}>
                  <span>New</span><span>Register</span>
                </Nav.Link>
                
                {/* Login Pill Button */}
                <Link to="/login" style={pillButtonStyle}>
                  Customer <br /> Login
                </Link>
              </div>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
