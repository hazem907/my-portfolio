import React from "react";
// import HomeSocials from '../home/HomeSocials'
import "./footer.css";
import { FaFacebook } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";

const Footer = () => {
  return <footer>
    <a href="#" className="footer_logo"></a>
    <ul className="perma_links">
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#services">Services</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contacts">Contacts</a></li>
      
    </ul>
    <div className="footer_socials">
      <a href="" target="_blank"><FaFacebook/></a>
      <a href="" target="_blank"><FaSquareInstagram/></a>
      <a href="" target="_blank"><FaTwitter/></a>
    </div>
    <div className="footer_copyright">
      <small>&copy;<a href="#">Hazem Saleh</a> all rights reserved</small>
    </div>
  </footer>;
};

export default Footer;