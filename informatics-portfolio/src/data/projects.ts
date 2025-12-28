import { Project } from '../types';

export const projects: Project[] = [
    {
        id: '1',
        title: "Project One",
        description: "A brief description of Project One, highlighting its features and technologies used.",
        technologies: ["React", "TypeScript"],
        repository: "https://github.com/username/project-one",
        link: "https://username.github.io/project-one"
    },
    {
        id: '2',
        title: "Project Two",
        description: "A brief description of Project Two, highlighting its features and technologies used.",
        technologies: ["Node.js", "Express"],
        repository: "https://github.com/username/project-two",
        link: "https://username.github.io/project-two"
    },
    {
        id: '3',
        title: "Project Three",
        description: "A brief description of Project Three, highlighting its features and technologies used.",
        technologies: ["Python", "Django"],
        repository: "https://github.com/username/project-three",
        link: "https://username.github.io/project-three"
    }
];