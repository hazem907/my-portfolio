import React from 'react'
import "./skills.css"
import css from "../../assets/css3.svg"
import reactjs from "../../assets/react.svg"
import expressjs from "../../assets/expressjs.svg"
import figma from "../../assets/figma.svg"
import javascript from "../../assets/javascript.svg"
import mongo from "../../assets/mongodb.svg"
import nodejs from "../../assets/nodejs.svg"
import tailwind from "../../assets/tailwindcss.svg"


const skillData = [
    {
        id:1,
        img:css,
        title:"css",
        desc:"User Interface"
},
    {
        id:2,
        img:javascript,
        title:"javascript",
        desc:"interaction"
},
    {
        id:3,
        img:reactjs,
        title:"react",
        desc:"Framework"
},
    {
        id:4,
        img:tailwind,
        title:"tailwind",
        desc:"User Interface"
},
    {
        id:5,
        img:nodejs,
        title:"nodejs",
        desc:"Web Server"
},
    {
        id:6,
        img:figma,
        title:"figma",
        desc:"design tool"
},
    {
        id:7,
        img:expressjs,
        title:"expressjs",
        desc:"Node Framework"
},
    {
        id:8,
        img:mongo,
        title:"mongodb",
        desc:"Database"
}
]

const Skills = () => {
  return (
    <section className="skills" id='skills'>
        <div className="top_section">
            <h5>what skills I have</h5>
            <h2>My Experience</h2>
        </div>
        <div className="container container_skills">
          
             {skillData.map((el) => (
                <article key={el.id} className="card_skill">
                    <div className="icon">
                        <img src={el.img} alt="" />
                    </div>
                    <div className="content">
                        <h4>{el.title}</h4>
                        <p className="text_light">{el.desc}</p>
                    </div>
                </article>
            ))}
          
        </div>
    </section>
  )
}

export default Skills