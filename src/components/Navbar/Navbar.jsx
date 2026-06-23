import "./Navbar.css";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import { useState } from "react";
import logo from "../../assets/images/penta.logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">

      <div className="logo">
        <img src={logo} alt="Penta Freight" />
      </div>

      <div className="navbar-container">

        <nav className={menuOpen ? "nav active" : "nav"}>

          <Link to="/" onClick={() => setMenuOpen(false)}>
            HOME
          </Link>

          <a href="/#about" onClick={() => setMenuOpen(false)}>
            ABOUT US
          </a>

          <a href="/#services" onClick={() => setMenuOpen(false)}>
            SERVICES
          </a>

          <div className="dropdown">

            <div className="dropdown-title">
              <span>
                Penta<span className="blue">KUHL</span>
              </span>

              <FaChevronDown className="down" />
            </div>

            <div className="dropdown-menu">

              <Link
                to="/parcel-shippers"
                onClick={() => setMenuOpen(false)}
              >
                Parcel Shippers
              </Link>

              <Link
                to="/pallet-shippers"
                onClick={() => setMenuOpen(false)}
              >
                Pallet Shippers
              </Link>

            </div>

          </div>

          <Link
            to="/industries"
            onClick={() => setMenuOpen(false)}
          >
            INDUSTRIES
          </Link>

          <a href="#">CAREERS</a>

          <a href="#">CONTACT</a>

        </nav>

        <div
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

    </header>
  );
}

export default Navbar;