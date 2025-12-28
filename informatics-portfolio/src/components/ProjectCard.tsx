import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
    project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    return (
        <div className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="technologies">
                {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                ))}
            </div>
            <div className="links">
                <a href={project.link} target="_blank" rel="noopener noreferrer">Live Demo</a>
                {project.repository && (
                    <a href={project.repository} target="_blank" rel="noopener noreferrer">Repository</a>
                )}
            </div>
        </div>
    );
};

export default ProjectCard;