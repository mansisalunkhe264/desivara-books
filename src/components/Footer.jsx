import { Link } from "react-router-dom";
import { FaInstagram, FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import "../styles/footer.css";

function Footer() {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (

    <footer className="footer">

      <div className="footer-container">

        {/* Logo */}

        <div className="footer-section">

          <h2>📚 Desivara</h2>

          <p>
            Discover books, explore genres, and find your next favorite read.
            Built for readers who love stories.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-section">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/books">Discover</Link>

          <Link to="/genres">Genres</Link>

          <Link to="/favorites">Favorites</Link>

          <Link to="/contact">Contact</Link>

        </div>

        {/* Contact */}

        <div className="footer-section">

          <h3>Contact</h3>

          <p>📍 Mumbai, India</p>

          <p>📧 support@desivara.com</p>

          <p>📞 +91 98765 43210</p>

        </div>

        {/* Social */}

        <div className="footer-section">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <FaInstagram />

            <FaGithub />

            <FaLinkedin />

          </div>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Desivara. All Rights Reserved.
        </p>

        <button onClick={scrollTop} className="top-btn">

          <FaArrowUp />

        </button>

      </div>

    </footer>

  );
}

export default Footer;