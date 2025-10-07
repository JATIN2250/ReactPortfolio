import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Footer from './components/Footer';
import Experience from './components/Experience';



function App() {
  useEffect(() => {
    window.scrollTo(0,0);
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 120,
      easing: 'ease-in-out'
    });
    AOS.refresh();
  }, []);
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Skills isVisible={true} />
        <Experience />
        <Projects />
        <Certificates />
        <Footer />
        
        
      </main>
    </>
  )
}
export default App;
