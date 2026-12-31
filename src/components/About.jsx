import "./About.css";

function About() {
    return (
        <section className="about">
            <div className="about-content">
                <div className="about-text">
                    <h2>About Me</h2>

                    <p>
                        I'm Adithya, a second-year BCA student at
                        YIMS Palakkad.
                    </p>

                    <p>
                        I have learned about ReactJS and I'm
                        interested in web development.
                    </p>

                    <p>
                        Currently, I'm focusing on Data Analytics
                        and Business Analytics.
                    </p>
                    <p>
                        I enjoy exploring new technologies and learning new skills.
                        Iam always interested in improving my knowledge and gaining practical experience.
                        I believe in continuous learning,creativity and teamwork.my goal is to build a 
                        successful craeer in the IT industry and become a skilled Professional.

                    </p>
                </div>

                <div className="about-image">
                    <img src="/image/adithya.jpg" alt="Adithya" />
                </div>
            </div>
        </section>
    );
}

export default About;