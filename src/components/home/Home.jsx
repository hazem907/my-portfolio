import React from "react";
import me from "../../assets/me.png"
import "./home.css"
import cv from "../../assets/Hazem_Saleh_Mohamed_Junior_Full_Stack_Developer_CV_v2.pdf"
import HomeSocials from "./HomeSocials";

// import './index.css'

const Home = () => {
  return (
    <div className="home" id="home">
      <div className="container home_container">
        <h4>hello I'm</h4>
        <h1>Hazem Saleh</h1>
        <h4 className="text-color">MERN STACK DEVELOPER</h4>
        <div className="btns">
          <a href={cv} className="btn" download>
            Download CV
          </a>
          <a href="#" className="btn btn-primary">
            let's talk
          </a>
        </div>
        <div className="me">
            <img src={me} alt="profile" />
        </div>
        <a href="#about" className="scroll_down">scroll down</a>
        <HomeSocials/>
      </div>
    </div>
  );
};

export default Home;