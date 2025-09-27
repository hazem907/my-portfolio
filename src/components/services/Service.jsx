import React from "react";
import { MdDesignServices } from "react-icons/md";
import { IoIosRocket } from "react-icons/io";
import { FaCode } from "react-icons/fa";
import "./service.css";

const Service = () => {
  return (
    <section id="services">
      <div className="top_section">
        <h5>What I offer</h5>
        <h2>Services</h2>
      </div>
      <div className="container container_services">
        <aricle className="cards">
          <MdDesignServices className="icon" />
          <h2>web designer</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui,
            officiis!
          </p>
        </aricle>
        <aricle className="cards">
          <IoIosRocket className="icon" />
          <h2> fast performence</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui,
            officiis!
          </p>
        </aricle>
        <aricle className="cards">
          <FaCode className="icon" />
          <h2>clean code</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui,
            officiis!
          </p>
        </aricle>
      </div>
    </section>
  );
};

export default Service;