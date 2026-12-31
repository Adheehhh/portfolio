import "./Education.css";

function Education() {
    return (
        <section className="education">
            <h2>My Education</h2>

            <div className="education-container">

                <div className="education-card">
                    <h3>10th</h3>
                    <p>Successfully Qualified</p>
                </div>

                <div className="education-card">
                    <h3>Plus Two</h3>
                    <p>BioScience</p>
                </div>

                <div className="education-card">
                    <h3>Degree</h3>
                    <p>Bachelor of Computer Applications (BCA)</p>
                    <span>Currently Studying</span>
                </div>

            </div>
        </section>
    );
}

export default Education;