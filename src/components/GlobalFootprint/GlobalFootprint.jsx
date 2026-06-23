import "./GlobalFootprint.css";

import logo from "../../assets/images/penta.logo.png";
import homemap from "../../assets/images/home/home.map.webp";

function GlobalFootprint() {
  return (
    <section className="global-footprint">

      {/* Left Vertical Logo */}

      <div className="global-logo">
        <img src={logo} alt="Penta Freight" />
      </div>

      <div className="global-container">

        <h2>
          Our <span>Global Footprint</span>
        </h2>

        <div className="map-wrapper">

          <img
            src={homemap}
            alt="World Map"
            className="world-map"
          />

        </div>

      </div>

    </section>
  );
}

export default GlobalFootprint;