import React from "react";
import me2 from "../../assets/me 2.png";
import "./about.css"
import { FaAward } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="top_section">
        <h5>Get to know</h5>
        <h2>About me</h2>
      </div>
      <div className="container about_container">
        <div className="about_me">
          <div className="about_me_img">
            <img src={me2} alt="about" />
          </div>
        </div>
        <div className="about_content">
          <div className="about_cards">
            <div className="about_card">
              <FaAward className="about_icon" />
              <h5>Experience</h5>
              <small>1 year working</small>
            </div>
            <div className="about_card">
              <FiUsers className="about_icon" />
              <h5>Clients</h5>
              <small> many clients</small>
            </div>
            <div className="about_card">
              <VscFolderLibrary className="about_icon" />
              <h5>Projects</h5>
              <small>Several projects</small>
            </div>
          </div>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat qui
            exercitationem ad necessitatibus? Ipsam a repudiandae soluta
            dignissimos quam ipsum at, iusto impedit atque alias porro culpa
            corporis quidem earum?
          </p>
          <a href="#" className="btn btn-primary">
            let's talk
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;