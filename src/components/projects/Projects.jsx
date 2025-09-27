import React from "react";
import "./projects.css";
import portfolio1 from "../../assets/portfolio1.jpg";
import portfolio2 from "../../assets/portfolio2.jpg";
import portfolio3 from "../../assets/portfolio3.jpg";
import portfolio4 from "../../assets/portfolio4.jpg";
import portfolio5 from "../../assets/portfolio5.png";
import portfolio6 from "../../assets/portfolio6.jpg";
const portfolioData = [
  {
    id: 1,
    title: "portfolio item 1",
    img: portfolio1,
    github: "https://github.com/project1",
    demo: "https://demo1.com",
  },
  {
    id: 2,
    title: "portfolio item 2",
    img: portfolio2,
    github: "https://github.com/project2",
    demo: "https://demo2.com",
  },
  {
    id: 3,
    title: "portfolio item 3",
    img: portfolio3,
    github: "https://github.com/project3",
    demo: "https://demo3.com",
  },
  {
    id: 4,
    title: "portfolio item 4",
    img: portfolio4,
    github: "https://github.com/project4",
    demo: "https://demo4.com",
  },
  {
    id: 5,
    title: "portfolio item 5",
    img: portfolio5,
    github: "https://github.com/project5",
    demo: "https://demo5.com",
  },
  {
    id: 6,
    title: "portfolio item 6",
    img: portfolio6,
    github: "https://github.com/project6",
    demo: "https://demo6.com",
  },
];

const Projects = () => {
  return (
    <section className="section_projects" id="projects">
      <div className="top_section">
        <h5>My Recent Works</h5>
        <h2>Portfolio</h2>
      </div>
      <div className=" container projects_container">
        {portfolioData.map((el) => (
          
            <article key={el.id} className="portfolio_item">
              <div className="portfolio_item_img">
                <img src={el.img} alt="" />
              </div>
            <h3>{el.title}</h3>
            <div className="portfolio_item_btns">
              <a href={el.github} target="_blank" className="btn">
                Github
              </a>
              <a href={el.demo}  target="_blank" className="btn btn-primary">
                Live Demo
              </a>
            </div>
            </article>

         
        ))}
      </div>
    </section>
  );
};

export default Projects;