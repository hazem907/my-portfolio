import React, { useRef } from 'react';
import { MdOutlineEmail } from "react-icons/md";
import { FaFacebookMessenger } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
import emailjs from '@emailjs/browser';
import "./contact.css"
const contactData = [
    {
        id:1,
        title:"email",
        icon:<MdOutlineEmail />,
        info:"hazem22saleh@gmail.com",
        link:"mailto:hazem22saleht@gmail.com"
        

    },
      {
        id:2,
        title:"messenger",
        icon:<FaFacebookMessenger />,
        info:"https://www.facebook.com/zoma.saleh?locale=ar_AR",
        link:"https://m.me/Hazem L Maazoun",

    },
      {
        id:3,
        title:"whatsapp",
        icon:<FaWhatsapp />,
        info:"01123117897",
        link:"https://api.whatsapp.com/send?phone=01123117897"

    }
]

const Contact = () => {
    const form = useRef();
      const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_27rq32o", 'template_9v7qlkn', form.current, 
         'mRoebJsQ-KFSLFj4X',
      )
   
  };
  return (
    <section className="contact" id="contacts">
        <div className="top_section">
            <h5>Get In Touch</h5>
            <h2>Contact Me</h2>
        </div>
        <div className="container contact_container">
            <div className="contact_options">
                {contactData.map((el)=>(
                    <article className='contact_option' key={el.id}>
                        {el.icon}
                        <h3>{el.info}</h3>
                        <a href={el.link} target='_blank'>send message</a>
                    </article>

                ))}

            </div>
            <form ref={form} onSubmit={sendEmail}>
                <input type="text" placeholder='full name' name='name' />
                <input type="email" placeholder='email' name='email'/>
                <textarea rows={10} name="message" id="" placeholder='enter your message'></textarea>
                <button type='submit' className="btn btn-primary"> send</button>
            </form>
        </div>
    </section>
  )
}

export default Contact