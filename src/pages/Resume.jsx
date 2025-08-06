import React from 'react'
import "../styles/Resume.css"

function Resume() {
  return (
    <div className="resume-page">
      <h1 className="name">RATHNAKUMARI</h1>
      <p className="location">Eturnagaram,Telangana</p>
      <p className="contact">
        📞 +91 8121294250 | ✉️ rathnakumari.degala777@gmail.com |
        <a href="portfolio url" target="_blank">Portfolio</a> |
        <a href="linkedin url" target="_blank">LinkedIn</a>
      </p>
      <section>
        <h2>Objective</h2>
        <p>
          A dedicated AI/ML engineering graduate with a strong academic record and experience in cross-team collaboration.
          Passionate about designing, implementing, and securing software, with a commitment to delivering high-quality results

        </p>
      </section>
      <section>
        <h2>Education</h2>
        <ul>
          <li><strong>B.Tech - AI&ML </strong>|MRUH|2024-2028|CGPA:8.86</li>
          <li><strong>Intermediate</strong>|Tejas|2022-2024|CGPA:9.87</li>
          <li><strong>SSC</strong>|Brahmani High School|2021-2022|CGPA:9.8</li>
        </ul>
      </section>
      <section>
        <h2>Technical Skills</h2>
        <ul>
          <li><strong>Languages:</strong>C, MySQL, Javascript</li>
          <li><strong>Frameworks & Tech:</strong> HTML, CSS, Bootstrap,ReactJS</li>
          <li><strong>Tools:</strong> Git, VS Code, Canva</li>
          <li><strong>Others:</strong>DBMS,Communication,Leadership,TeamWork</li>
        </ul>
      </section>
      <section>
        <h2>Projects</h2>
        <div className="project">
          <h3>Real-Time Dental Labs Automation Software</h3>
          <p>Role: Frontedd Developer | Mar 2022 - July 2022</p>
          <ul>
            <li>Developed a web app to manage dental business operations, doctor</li>
            <li><strong>Tech Stack:</strong>HTML,CSS,Bootstrap</li>
          </ul>
        </div>
      </section>
      <section>
        <h2>Research Projects</h2>
        <div className='project'>
          <h3>AI-Powered Chatbot for College Enquiries</h3>
          <p>Duration: June 2024 – Ongoing</p>
          <ul>
            <li>Developed a chatbot to assist students with course details, fee structure, and admission queries.</li>
            <li>Used Natural Language Processing techniques to understand user intent.</li>
            <li><strong>Tech Stack:</strong> Python, Flask, Dialogflow</li>
          </ul>
        </div>

        <div className='project'>
          <h3>Crop Disease Prediction using Machine Learning</h3>
          <p>Duration: April 2024 – July 2024</p>
          <ul>
            <li>Built a model to predict common crop diseases from leaf images.</li>
            <li>Improved accuracy by using CNN-based deep learning models.</li>
            <li><strong>Tech Stack:</strong> Python, TensorFlow, OpenCV</li>
          </ul>
        </div>
      </section>

      <section>
        <h2>Certificates & Workshops</h2>
        <ul>
          <li><strong>Introduction to Artificial Intelligence</strong> – NPTEL, Jan 2024</li>
          <li><strong>Responsive Web Design</strong> – freeCodeCamp, March 2024</li>
          <li><strong>Version Control with Git</strong> – Coursera, April 2024</li>
          <li><strong>Canva Design Essentials</strong> – Canva Certification, Feb 2024</li>
        </ul>
      </section>
      <section>
        <h2>Extra Curricular Activities</h2>
        <ul>
          <li><strong>Placement Cell Student Coordinator:</strong>Managed placement drives,handled communication.</li>
          <li><strong>Class Representative:</strong> Bridged Communication between students and faculty,organized academic discussions.</li>
        </ul>
      </section>
    </div>
  )
}

export default Resume