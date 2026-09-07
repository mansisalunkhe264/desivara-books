import { Link, NavLink } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">

        <Link to="/">
          Desivara
        </Link>

      </div>

      <ul className="nav-links">

        <li>
          <NavLink to="/">
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/books">
            Discover
          </NavLink>
        </li>

        <li>
          <NavLink to="/genres">
            Genres
          </NavLink>
        </li>

        <li>
          <NavLink to="/favorites">
            Favorites
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact">
            Contact
          </NavLink>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;