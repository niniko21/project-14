import React from "react";
import "./homeStyle.css";
import baner from "../../assets/baner.png";
import Analytics  from "../../analytics/Analytics";
import LowerBlocks from '../../homePage-lowerBlocks/lowerBlocks';


function Home() {
  return (
    <>
      <div className="home-page-block">
        <div className="home-page-container">
          <img src={baner} alt="banner" className="banner-image" />
        </div>
      </div>
      <Analytics/>
      <LowerBlocks/> 
    </>
  );
}

export default Home;
