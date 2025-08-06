import React,{useState} from 'react';
import "../styles/Portfolio.css";
import Project1 from "../assets/Project1.jpeg";
import Project2 from "../assets/Project2.png";
import Project3 from "../assets/Project3.png";
import Project4 from "../assets/Project4.png";
import Project5 from "../assets/Project5.png";
import Project6 from "../assets/Project6.png";

const projects=[
  {id:1, title: "Placement Portal",image:Project1,category:"TNPC"},
  {id:2, title: "Recruiters Page",image:Project2,category:"TNPC"},
  {id:3, title: "Artificial Intelligence",image:Project3,category:"TNPC"},
  {id:4, title: "Appointment Manager",image:Project4,category:"App Design"},
  {id:5, title: "Campus Map",image:Project5,category:"TNPC"},
  {id:6, title: "Tooth Catalogue",image:Project6,category:"Dental Labs"},
];

const categories=["All", "TNPC", "Dental Labs", "Expense Tracker"];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects=activeCategory==="All"? projects:projects.filter((project) => project.category===activeCategory);

  return (
    <div className="portfolio-page">
      <h2 className="portfolio-heading">My Portfolio</h2>
      <p className="portfolio-subheading">
        Explore some of the projects I've worked on.Each one reflects creativity,
        problem-solving,and practical application of tech skills.
      </p>
      <div className="portfolio-filters">
        {categories.map((category) => (
      <button key={category} className={`filter-btn ${activeCategory===category ? "active" : ""}`}
          onClick={() => setActiveCategory(category)}>{category}</button>

        ))}
      </div>
       <div className="portfolio-grid">
        {filteredProjects.map((project) => (
        <div className="project-card key={project.id}">
          <img src={project.image} alt={project.title} />
            <div className="project-info">
              <h4>{project.title}</h4>
              <span>{project.category}</span>
            </div>
         </div>))}
      </div>
      </div>

  
  )
}

export default Portfolio