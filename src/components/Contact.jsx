
import "./Contact.css";

function Contact() {
    return (
        <section className="contact">

            <div className="contact-heading">
                <h3>LET'S CONNECT</h3>
                <h1>Contact <span>Me</span></h1>
                <p>
                    Have a question or want to connect?
                    Feel free to get in touch with me!
                </p>
            </div>

            <div className="contact-container">

                {/* Contact Information */}
                <div className="contact-info">

                    <h2>Get In Touch</h2>

                    <p>
                        I would love to hear from you.
                        Whether you have a question, suggestion,
                        or just want to say hello, my inbox is open!
                    </p>

                    <div className="info-item">
                        <h3>Email</h3>
                        <p>[Your email address]</p>
                    </div>

                    <div className="info-item">
                        <h3>Phone</h3>
                        <p>[Your phone number]</p>
                    </div>

                    <div className="info-item">
                        <h3>Location</h3>
                        <p>[Your location]</p>
                    </div>

                </div>

                {/* Contact Form */}
                <div className="contact-form">

                    <h2>Send Me a Message</h2>

                    <form>

                        <input
                            type="text"
                            placeholder="Your Name"
                            required
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            required
                        />

                        <input
                            type="tel"
                            placeholder="Your Phone Number"
                        />

                        <input
                            type="text"
                            placeholder="Your Subject"
                        />

                        <textarea
                            placeholder="Write your message here..."
                            rows="5"
                            required
                        ></textarea>

                        <button type="submit">
                            Send Message
                        </button>

                    </form>

                </div>

            </div>

        </section>
    );
}

export default Contact;
