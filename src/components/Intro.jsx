
import "./Intro.css";
import { Link } from "react-router-dom";

function Intro() {
    return (
        <section className="intro">

            <div className="intro-content">

                <h3>WELCOME TO MY PORTFOLIO</h3>

                <h1>
                    Hi, I'm <span>Adithya</span>
                </h1>

                <h2>BCA Student | Aspiring Web Developer</h2>

                <p>
                    I am Adithya, a second-year Bachelor of Computer
                    Applications (BCA) student at YIMS, Palakkad.

                    I am passionate about technology, creativity,
                    and exploring new ideas. I enjoy learning web
                    development, improving my programming skills,
                    and creating innovative digital experiences.

                    This portfolio showcases my educational journey,
                    technical skills, interests, and projects.
                </p>

                <div className="intro-buttons">
                    <Link to="/about" className="about-btn">
                        About Me
                    </Link>

                    <Link to="/contact" className="contact-btn">
                        Contact Me
                    </Link>
                </div>

            </div>

            <div className="intro-image">
                <img src="/image/adithya.jpg" alt="Adithya" />
            </div>

        </section>
    );
}

export default Intro;
