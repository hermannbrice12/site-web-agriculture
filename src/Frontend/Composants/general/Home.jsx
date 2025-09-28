import React from "react";
import Header from "./Header";
import Main from "./Main";
import FoodCategories from "./Categories";
import AboutUs from "./About";
import Contact from "./Contact";
import Footer from "./Footer";

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <Main />
      <FoodCategories />
      <AboutUs />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
