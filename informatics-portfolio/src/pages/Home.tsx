import React from 'react';

const Home: React.FC = () => {
    return (
        <div className="home">
            <header>
                <h1>Welcome to My Informatics Engineering Portfolio</h1>
                <p>Explore my projects, skills, and experiences in the field of informatics engineering.</p>
            </header>
            <section className="introduction">
                <h2>About Me</h2>
                <p>I am an informatics engineer with a passion for technology and innovation. My expertise includes software development, data analysis, and system design.</p>
            </section>
            <section className="call-to-action">
                <h2>Get Started</h2>
                <p>Check out my projects to see what I've been working on!</p>
            </section>
        </div>
    );
};

export default Home;