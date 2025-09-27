import React, { useState } from 'react'
import { IoHomeOutline } from "react-icons/io5";
import { LuUserRound } from "react-icons/lu";
import { BiBook } from "react-icons/bi";
import { RiServiceLine } from "react-icons/ri";
import { BiMessageSquareDetail } from "react-icons/bi";
import "./nav.css"

const Nav = () => {
    const[active,setactive]=useState("#")
  return (
  <nav>
    <a href="#" className={active==="#"?"active":""} onClick={()=>setactive("#")}><IoHomeOutline/></a>
    <a href="#about" className={active==="#about"?"active":""} onClick={()=>setactive("#about")}><LuUserRound/></a>
    <a href="#services" className={active==="#services"?"active":""} onClick={()=>setactive("#services")}><BiBook/></a>
    <a href="#projects" className={active==="#projects"?"active":""} onClick={()=>setactive("#projects")}><RiServiceLine/></a>
    <a href="#contacts" className={active==="#contacts"?"active":""} onClick={()=>setactive("#contacts")}><BiMessageSquareDetail/></a>
  </nav>
  )
}

export default Nav