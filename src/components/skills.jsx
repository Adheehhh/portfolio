
import "./Skills.css";

function Skills() {
    return (
        <section className="skills">

            <div className="skills-heading">

                <h3>WHAT I KNOW</h3>

                <h1>My <span>Skills</span></h1>

                <p>
                    Here are some of the technical skills
                    and technologies I am learning and exploring.
                </p>

            </div>

            <div className="skills-container">

                <div className="skill-card">
                    <div className="skill-icon">🌐</div>
                    <h2>HTML</h2>
                    <p>
                        Knowledge of creating website structures
                        using HTML elements and tags.
                    </p>
                    <div className="skill-bar">
                        <div className="skill-progress html"></div>
                    </div>
                    <span>HTML</span>
                </div>

                <div className="skill-card">
                    <div className="skill-icon">🎨</div>
                    <h2>CSS</h2>
                    <p>
                        Interested in designing attractive
                        websites with layouts, colors and styling.
                    </p>
                    <div className="skill-bar">
                        <div className="skill-progress css"></div>
                    </div>
                    <span>CSS</span>
                </div>

                <div className="skill-card">
                    <div className="skill-icon">⚡</div>
                    <h2>JavaScript</h2>
                    <p>
                        Learning programming concepts and
                        interactive web development using JavaScript.
                    </p>
                    <div className="skill-bar">
                        <div className="skill-progress javascript"></div>
                    </div>
                    <span>JavaScript</span>
                </div>

                <div className="skill-card">
                    <div className="skill-icon">⚛️</div>
                    <h2>ReactJS</h2>
                    <p>
                        Learning component-based development
                        and building user interfaces using ReactJS.
                    </p>
                    <div className="skill-bar">
                        <div className="skill-progress react"></div>
                    </div>
                    <span>ReactJS</span>
                </div>

                <div className="skill-card">
                    <div className="skill-icon">🤖</div>
                    <h2>Artificial Intelligence</h2>
                    <p>
                        Interested in exploring AI technologies
                        and understanding their applications.
                    </p>
                    <div className="skill-bar">
                        <div className="skill-progress ai"></div>
                    </div>
                    <span>AI</span>
                </div>

                <div className="skill-card">
                    <div className="skill-icon">📊</div>
                    <h2>Data Analytics</h2>
                    <p>
                        Interested in data analysis and learning
                        how data can support better decisions.
                    </p>
                    <div className="skill-bar">
                        <div className="skill-progress data"></div>
                    </div>
                    <span>Learning</span>
                </div>

            </div>

        </section>
    );
}

export default Skills;
