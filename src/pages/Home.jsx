import React from "react";
import TrendingPlaces from "../components/TrendingPlaces";
import Districts from "./Districts";
import PlaceList from "./PlaceList";
import ContactUs from "./Contact";
import Package from "./Package";
import WildPage from "./Wild";
import About from "./About";
// import Rooms from "./Rooms";
import WinterCamps from "./CampsList";


const Home = () => {
  return (
    <>
      <TrendingPlaces />
      <Districts />

      <PlaceList />
      <About />
      <ContactUs /> 
      <Package /> 
      <WinterCamps />
      {/* <Rooms /> */}
      <WildPage />  
      
      {/* You can add more sections like Services, Footer, etc. here */}
    </>
  );
};

export default Home;
