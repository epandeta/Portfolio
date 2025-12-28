import React from 'react';

const About: React.FC = () => {
    return (
        <div className="about">
            <h1>About Me</h1>
            <p>
                I am an Informatics Engineer with a passion for technology and innovation. 
                My background includes a strong foundation in software development, data analysis, 
                and system design. I enjoy solving complex problems and creating efficient solutions 
                that enhance user experiences.
            </p>
            <h2>Skills</h2>
            <ul>
                <li>Programming Languages: JavaScript, TypeScript, Python</li>
                <li>Frameworks: React, Node.js</li>
                <li>Databases: MySQL, MongoDB</li>
                <li>Tools: Git, Docker, Vite</li>
                <li>Soft Skills: Teamwork, Communication, Problem-Solving</li>
            </ul>
            <h2>Education</h2>
            <p>
                Bachelor of Science in Informatics Engineering from XYZ University. 
                Graduated with honors and completed various projects that honed my skills 
                in software development and data management.
            </p>
        </div>
    );
};

export default About;