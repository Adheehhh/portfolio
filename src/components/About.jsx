
import "./About.css";

function About() {
    return (
        <section className="about">

            <div className="about-content">

                <div className="about-text">

                    <h3>GET TO KNOW ME</h3>

                    <h1>About <span>Me</span></h1>

                    <h2>Adithya | BCA Student</h2>

                    <p>
                        Hello! I'm Adithya, a second-year Bachelor
                        of Computer Applications (BCA) student at
                        YIMS, Palakkad.
                    </p>

                    <p>
                        I have learned the fundamentals of ReactJS
                        and developed a strong interest in web
                        development. I enjoy creating websites,
                        exploring new technologies, and improving
                        my programming knowledge.
                    </p>

                    <p>
                        Currently, I am focusing on Data Analytics
                        and Business Analytics to expand my
                        technical knowledge and understand how
                        data helps in making better decisions.
                    </p>

                    <p>
                        I believe in continuous learning, creativity,
                        and teamwork. I always look forward to
                        gaining practical experience and developing
                        new skills.
                    </p>

                    <p>
                        My goal is to build a successful career
                        in the IT industry and become a skilled
                        IT professional.
                    </p>

                    <div className="about-details">
                        <div>
                            <strong>Name:</strong> Adithya
                        </div>

                        <div>
                            <strong>Course:</strong> BCA
                        </div>

                        <div>
                            <strong>College:</strong> YIMS, Palakkad
                        </div>

                        <div>
                            <strong>Interest:</strong> Web Development
                        </div>
                    </div>

                </div>

                <div className="about-image">
                    <img
                        src="/image/adithya.jpg"
                        alt="Adithya"
                    />
                </div>

            </div>

        </section>
    );
}

export default About;
