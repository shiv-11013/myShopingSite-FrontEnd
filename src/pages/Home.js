import React from "react";
import Header from "../components/Header";
import Categories from "../components/Categories";
import Banner from "../components/Banner";
import NewArrivals from "../components/NewArrivals";

function Home() {
  return (
    <>
      <Header />
      <Categories />
      <Banner />
      <NewArrivals />
    </>
  );
}

export default Home;
