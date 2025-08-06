import React from 'react';
import "../Styles/Skills.css";

const skillsData = [
    { name: "HTML", Percentage: "89" },
    { name: "JavaScript", Percentage: "90" },
    { name: "Java", Percentage: "40" },
    { name: "CSS", Percentage: "95" },
    { name: "C++", Percentage: "90" },
    { name: "Canva", Percentage: "55" },
];

function Skills() {
    return (
        <div className='skills-container'>
            <h2 className='skills-title'>My Skills</h2>
            <p className='skills-intro'>
                Below are the technologies and tools I'm proficient in,
                along with an estimate of my confidence in each.
            </p>
            <div className='skills-list'>
                {skillsData.map((skill, index) => (
                    <div className='skill-item' key={index}>
                        <div className='skill-header'>
                            <span>{skill.name}</span>
                            <span>{skill.Percentage}%</span>
                        </div>
                        <div className='skill-bar'>
                            <div className='skill-fill' style={{ width: `${skill.Percentage}%` }}>                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Skills;