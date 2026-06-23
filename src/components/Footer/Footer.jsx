import "./Footer.css";
import { FaLinkedinIn } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* -------- Row 1 -------- */}

        <div className="footer-grid">

          <div className="office-intro">
            <h3>
              Our <span>India</span> Offices
            </h3>

            <p>
              Penta Freight delivers seamless logistics across India,
              with branches in key cities for your convenience.
            </p>
          </div>

          <div className="office">
            <h4>Mumbai</h4>

            <p>
              902, 'A' Wing, Times Square,
              Andheri-Kurla Road,
              Marol,
              Andheri (East),
              Mumbai 400059
            </p>

            <a href="tel:+912262226222">
              +91 22-6222-6222
            </a>

          </div>

          <div className="office">

            <h4>Ahmedabad</h4>

            <p>
              D21 The Address,
              True Value West Gate,
              SG Highway,
              Ahmedabad 380009
            </p>

            <a href="tel:+917940227900">
              +91 7940227900
            </a>

          </div>

          <div className="office">

            <h4>Bengaluru</h4>

            <p>
              205, 2nd Floor,
              Connection Point,
              HAL Airport Exit Road,
              Bangalore 560017
            </p>

            <a href="tel:+918041125590">
              +91 80-4112-5590
            </a>

          </div>

        </div>

        {/* -------- Row 2 -------- */}

        <div className="footer-grid">

          <div className="office">

            <h4>Chennai</h4>

            <p>
              Flat No. A1,
              1st Floor,
              No.24 Vembuli Amman Koil Street,
              Palavanthangal,
              Chennai 600114
            </p>

            <a href="#">
              +91-44-22241462 / 1464
            </a>

          </div>

          <div className="office">

            <h4>Delhi</h4>

            <p>
              Khasra No.10/1/10/2,
              11/5/1,
              Samalkha,
              Old Delhi-Gurgaon Road,
              New Delhi 110037
            </p>

            <a href="#">
              +91 11-4078-2222
            </a>

          </div>

          <div className="office">

            <h4>Hyderabad</h4>

            <p>
              Cargo Satellite Building,
              Rajiv Gandhi International Airport,
              Shamshabad,
              Telangana 501218
            </p>

            <a href="#">
              +91 40-2400-4048
            </a>

          </div>

          <div className="office">

            <h4>Kolkata</h4>

            <p>
              131 Jangalpur Road,
              Airport Gate No.3,
              Motilal Colony,
              Kolkata 700081
            </p>

            <a href="#">
              +91 33-2514-7089
            </a>

          </div>

        </div>

        {/* -------- Row 3 -------- */}

        <div className="footer-grid usa-row">

          <div className="office-intro">

            <h3>
              Our <span>USA</span> Office
            </h3>

            <p>
              Penta Freight has expanded its operations globally,
              beginning with the USA, to offer continuous support
              across continents.
            </p>

          </div>

          <div className="office">

            <h4>Chicago</h4>

            <p>
              Penta Freight Pvt. Ltd.
              5100 Newport Dr.
              Suite 4,
              Rolling Meadows,
              IL 60008,
              USA
            </p>

            <a href="#">
              +040 234 6559 / +224 434 2154
            </a>

          </div>

        </div>

      </div>

      {/* -------- Bottom Bar -------- */}

      <div className="footer-bottom">

        <p>
          © 2026 Penta Freight. All Rights Reserved.
          <span> Developed by Nipralo</span>
        </p>

        <div className="social">

          <a href="#">
            <FaLinkedinIn />
          </a>

        </div>

        <div className="footer-links">

          <a href="#">Privacy Policy</a>

          <span>•</span>

          <a href="#">Terms & Conditions</a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;