
import React, { useEffect, useRef, useState } from 'react';
import '../styles/Home.css';
import profileImg from '../assets/whatsapp.jpg';
import { Link } from 'react-router-dom';


 function Home() {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);


useEffect(() => {
  if (!vantaEffect && window.VANTA && window.THREE && vantaRef.current) {
    const effect = window.VANTA.BIRDS({
      el: vantaRef.current,
      mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  scaleMobile: 1.00,
  color1: 0xed0f0f,
  color2: 0xdbee5,
  wingSpan: 23.00,
  separation: 26.00


    });


    setVantaEffect(effect);
  }


  return () => {
    if (vantaEffect) vantaEffect.destroy();
  };
}, [vantaEffect]);


  return (
    <div ref={vantaRef} className="home-vanta">
      <div className="home-content">
        <div className="text-section">
          <h1>Hello, I'm <span className="highlight">Rathnakumari</span></h1>
          <h2>Full Stack Developer | React Enthusiast</h2>
          <p>
            I build responsive and interactive web applications using modern frontend technologies.
            Passionate about clean UI and great user experience.
          </p>
          <Link to="/resume" className="resume-button">View Resume</Link>
        </div>


        <div className="image-section">
          <img src={profileImg} alt="Profile" />
        </div>
      </div>
    </div>
  );
}
export default Home
