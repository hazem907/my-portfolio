// import logo from './logo.svg';
import './App.css';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import Home from './components/home/Home';
import Nav from './components/nav/Nav';
import Projects from './components/projects/Projects';
import Service from './components/services/Service';
import Skills from './components/skills/Skills';


function App() {
  return (
    <div >
       <Home/>
       <Nav/>
       <About/>
        <Skills/>
        <Service/>
         <Projects/>
         <Contact/>
         <Footer/>
  
    </div>
  );
}

export default App;
