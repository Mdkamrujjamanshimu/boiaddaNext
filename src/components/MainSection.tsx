import React from "react";
import Hero from "./Hero";
import AllProductCategory from "./AllProductCategory";

const MainSection = () => {
  return (
    <div className="container pt-[2rem] px-[2rem] pb-[8rem]">
      <Hero />
      <AllProductCategory/>
    </div>
  );
};

export default MainSection;
