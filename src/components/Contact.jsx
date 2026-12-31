import "./Contact.css";

function Contact() {
    return (
        <section className="contact">
            <h2>Contact Me</h2>

            <div className="contact-container">

                <div className="contact-info">
                    <h3>Get In Touch</h3>

                    <p>Email: maya@gmail.com</p>
                    <p>Phone No: 123456678</p>
                    <p>Location: Kadavanthara, Kochi</p>
                </div>

                <div className="contact-form">
                    <h3>Connect With Me</h3>

                    <form>
                        <input type="text" placeholder="Enter your name" required />

                        <input type="email" placeholder="Enter your email" required />

                        <input type="tel" placeholder="Enter your phone number" />

                        <input type="text" placeholder="Enter your location" />

                        <button type="submit">Connect</button>
                    </form>
                </div>

            </div>
        </section>
    );
}

export default Contact;