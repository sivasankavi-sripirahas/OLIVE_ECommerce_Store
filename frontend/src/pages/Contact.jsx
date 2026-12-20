
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess("Thank you! Your message has been prepared.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span>WE WOULD LOVE TO HEAR FROM YOU</span>
        <h1>Let's Talk.</h1>
        <p>
          Have a question or need assistance?
          Get in touch with our team.
        </p>
      </section>

      <section className="contact-container">
        <div className="contact-info">
          <span className="contact-label">GET IN TOUCH</span>
          <h2>We're here to help.</h2>
          <p>
            Whether you have a question about our products,
            orders or anything else, feel free to contact us.
          </p>

          <div className="contact-info-item">
            <Mail size={22} />
            <div>
              <strong>Email</strong>
              <span>support@olivestore.com</span>
            </div>
          </div>

          <div className="contact-info-item">
            <Phone size={22} />
            <div>
              <strong>Phone</strong>
              <span>+94 77 000 0000</span>
            </div>
          </div>

          <div className="contact-info-item">
            <MapPin size={22} />
            <div>
              <strong>Location</strong>
              <span>Sri Lanka</span>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send us a message</h2>

          {success && (
            <div className="contact-success">{success}</div>
          )}

          <form onSubmit={handleSubmit}>
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <label>Your Message</label>
            <textarea
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Send Message <Send size={16} />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
