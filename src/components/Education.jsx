
import "./Education.css";

function Education() {
    return (
        <section className="education">

            <div className="education-heading">
                <h3>MY ACADEMIC JOURNEY</h3>
                <h1>My <span>Education</span></h1>
                <p>
                    My educational journey and the knowledge
                    I have gained along the way.
                </p>
            </div>

            <div className="education-container">

                {/* 10th */}
                <div className="education-card">

                    <div className="education-icon">
                        🎓
                    </div>

                    <h2>10th Standard</h2>

                    <h3>Secondary Education</h3>

                    <p>
                        Successfully completed my 10th standard
                        and developed a strong foundation in
                        basic academic subjects.
                    </p>

                    <span>Completed</span>

                </div>

                {/* Plus Two */}
                <div className="education-card">

                    <div className="education-icon">
                        📚
                    </div>

                    <h2>Higher Secondary</h2>

                    <h3>BioScience</h3>

                    <p>
                        Completed my Plus Two in the BioScience
                        stream and gained knowledge in
                        biological and scientific subjects.
                    </p>

                    <span>Completed</span>

                </div>

                {/* Degree */}
                <div className="education-card">

                    <div className="education-icon">
                        💻
                    </div>

                    <h2>Degree</h2>

                    <h3>Bachelor of Computer Applications</h3>

                    <p>
                        Currently pursuing my BCA degree at
                        YIMS, Palakkad. Learning programming,
                        web development, and computer
                        applications.
                    </p>

                    <span>Currently Studying</span>

                </div>

            </div>

        </section>
    );
}

export default Education;
