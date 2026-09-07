import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
import "../styles/contact.css";

function Contact() {
  return (
    <div className="contact-page">

      <div className="contact-header">

        <h1>Get In Touch</h1>

        <p>
          We'd love to hear from you. Whether you have feedback, suggestions,
          or questions about books, feel free to contact us.
        </p>

      </div>

      <div className="contact-container">

        {/* Left Side */}

        <div className="contact-info">

          <h2>Contact Information</h2>

          <div className="info-box">

            <FaEnvelope className="icon" />

            <div>
              <h3>Email</h3>
              <p>support@desivara.com</p>
            </div>

          </div>

          <div className="info-box">

            <FaPhoneAlt className="icon" />

            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>

          </div>

          <div className="info-box">

            <FaMapMarkerAlt className="icon" />

            <div>
              <h3>Address</h3>
              <p>Mumbai, Maharashtra, India</p>
            </div>

          </div>

          <div className="social-icons">

            <FaInstagram />

            <FaGithub />

            <FaLinkedin />

          </div>

        </div>

        {/* Right Side */}

        <div className="contact-form">

          <h2>Send a Message</h2>

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;