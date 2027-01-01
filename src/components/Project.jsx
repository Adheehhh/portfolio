
import "./Project.css";

function Project() {
    return (
        <section className="project">

            <div className="project-heading">

                <h3>MY WORK</h3>

                <h1>My <span>Projects</span></h1>

                <p>
                    Here are some of the projects I have
                    worked on during my learning journey.
                </p>

            </div>

            <div className="project-container">

                <div className="project-card">

                    <div className="project-icon">
                        💻
                    </div>

                    <h2>Personal Portfolio Website</h2>

                    <p>
                        I developed a personal portfolio website
                        using ReactJS to showcase my profile,
                        educational background, technical skills,
                        interests, and projects.

                        The main purpose of this website is to
                        present my information in a professional
                        way and provide an overview of my
                        learning journey and abilities.

                        Through this project, I gained practical
                        experience in ReactJS, component-based
                        development, CSS styling, and responsive
                        web design.
                    </p>

                    <h3>Technologies Used</h3>

                    <div className="project-skills">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>JavaScript</span>
                        <span>ReactJS</span>
                    </div>

                    <div className="project-status">
                        <span>Completed Project</span>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Project;
