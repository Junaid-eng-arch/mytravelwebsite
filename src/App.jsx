// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import NavBar from "./components/Navbar";
// import Home from "./pages/Home";
// import PlaceDetail from "./pages/PlaceDetail";
// import PlaceInfo from "./pages/PlaceInfo";
// import PlaceList from "./pages/PlaceList";

// function App() {
//   return (
//     <Router>
//       <NavBar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//          <Route path="/places/:id" element={<PlaceDetail />} />
//          <Route path="/" element={<PlaceList />} />
//         <Route path="/places/:id1" element={<PlaceInfo />} />
//         {/* Add other pages later */}
//         {/* <Route path="/places" element={<Places />} /> */}
//         {/* <Route path="/packages" element={<Packages />} /> */}
//         {/* <Route path="/about" element={<About />} /> */}
//         {/* <Route path="/gallery" element={<Gallery />} /> */}
//         {/* <Route path="/register" element={<Register />} /> */}
//         {/* <Route path="/login" element={<Login />} /> */}
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import NavBar from "./components/Navbar";

// import Home from "./pages/Home";
// import Districts from "./pages/Districts";
// import PlacesByDistrict from "./pages/PlacesByDistrict";
// import PlaceList from "./pages/PlaceList";
// import PlaceInfo from "./pages/PlaceInfo";
// import Register from "./pages/Register";
// import Login from "./pages/Login";

// function App() {
//   return (
//     <Router>
//       <NavBar />

//       <Routes>
//         {/* Home */}
//         <Route path="/" element={<Home />} />

//         {/* Districts */}
//         <Route path="/districts" element={<Districts />} />

//         {/* Places filtered by district */}
//         <Route
//           path="/places-by-district/:district"
//           element={<PlacesByDistrict />}
//         />

//         {/* All places list */}
//         <Route path="/places" element={<PlaceList />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />

//         {/* Place detail page */}
//         <Route path="/places/detail/:id" element={<PlaceInfo />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import NavBar from "./components/Navbar";
// import Footer from "./components/Footer"; // 1. Import Footer
// import ContactUs from "./pages/Contact"; // 2. Import Contact Page

// import Home from "./pages/Home";
// import Districts from "./pages/Districts";
// import PlacesByDistrict from "./pages/PlacesByDistrict";
// import PlaceList from "./pages/PlaceList";
// import PlaceInfo from "./pages/PlaceInfo";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import PackageDetail from "./pages/PackageDetail"; // 3. Import Package Detail Page
// import MyBookings from "./pages/MyBookings"; // 4. Import MyBookings Page
// import Package from "./pages/Package"; // 5. Import Package Page
// import About from "./pages/About"; // 6. Import About Page
// import RoomDetail from "./pages/RoomDetail"; // 7. Import Room Detail Page
// import Rooms from "./pages/Rooms"; // 8. Import Rooms Page
// import BookRoom from "./pages/BookRoom"; // 9. Import Book Room Page
// import WinterCamps from "./pages/CampsList"; // 2. Import WinterCamps Page
// import JoinCamp from "./pages/JoinCamp"; // 3. Import JoinCamp Page

// function App() {
//   return (
//     <Router>
//       {/* This div wrapper ensures the footer stays at the bottom */}
//       <div className="d-flex flex-column min-vh-100">
        
//         <NavBar />

//         {/* The main tag grows to fill available space */}
//         <main className="flex-grow-1">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/districts" element={<Districts />} />
//             <Route path="/places-by-district/:district" element={<PlacesByDistrict />} />
//             <Route path="/places" element={<PlaceList />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/places/detail/:id" element={<PlaceInfo />} />
//             <Route path="/bookings" element={<MyBookings />} />
//             <Route path="/packages" element={<Package />} />
            
//             3. Add the Contact Route */
//            // <Route path="/contactus" element={<ContactUs />} />
//            <Route path="/packages/:id1" element={<PackageDetail />} />
//            <Route path="/about" element={<About />} />
//          <Route path="/rooms" element={<Rooms />} />
//      <Route path="/rooms/:id" element={<RoomDetail />} />
//      <Route path="/book-room/:id" element={<BookRoom />} />
//      <Route path="/" element={<WinterCamps />} />
// <Route path="/join/:id" element={<JoinCamp />} />
//           </Routes>
//         </main>

//         {/* 4. Footer stays outside Routes so it shows on every page */}
//         <Footer />
        
//       </div>
//     </Router>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Districts from "./pages/Districts";
import PlacesByDistrict from "./pages/PlacesByDistrict";
import PlaceList from "./pages/PlaceList";
import PlaceInfo from "./pages/PlaceInfo";
import Register from "./pages/Register";
import Login from "./pages/Login";
import PackageDetail from "./pages/PackageDetail";
import MyBookings from "./pages/MyBookings";
import Package from "./pages/Package";
import About from "./pages/About";
import RoomDetail from "./pages/RoomDetail";
import Rooms from "./pages/Rooms";
import BookRoom from "./pages/BookRoom";
import WinterCamps from "./pages/CampsList";
import JoinCamp from "./pages/JoinCamp";
import MyCamps from "./pages/MyCamps"; // NEW
import ContactUs from "./pages/Contact";

// PrivateRoute to protect logged-in pages
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("access");
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <NavBar />

        <main className="flex-grow-1">
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/districts" element={<Districts />} />
            <Route path="/places-by-district/:district" element={<PlacesByDistrict />} />
            <Route path="/places" element={<PlaceList />} />
            <Route path="/places/detail/:id" element={<PlaceInfo />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route path="/contactus" element={<ContactUs />} />
            <Route path="/packages" element={<Package />} />
            <Route path="/packages/:id1" element={<PackageDetail />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/rooms/:id" element={<RoomDetail />} />
            <Route path="/book-room/:id" element={<BookRoom />} />

            {/* Winter Camps */}
            <Route path="/camps" element={<WinterCamps />} />
            <Route
              path="/join/:id"
              element={
                <PrivateRoute>
                  <JoinCamp />
                </PrivateRoute>
              }
            />

            {/* My Camps (Protected) */}
            <Route
              path="/my-camps"
              element={
                <PrivateRoute>
                  <MyCamps />
                </PrivateRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;



