import "./Pentakuhl.css";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

import hero from "../assets/images/pentakuhl/pentakuhl.logo.png";
import img1 from "../assets/images/pentakuhl/pentakuhl.1.png";
import img2 from "../assets/images/pentakuhl/pentakuhl.2.png";
import img3 from "../assets/images/pentakuhl/pentakuhl.3.png";
import img4 from "../assets/images/pentakuhl/pentakuhl.4.png";

function Pentakuhl() {
  return (
    <>
      <Navbar />

      <section className="penta-hero">
        <div className="penta-overlay">
          <img src={hero} alt="PentaKUHL" className="pentakuhl-logo" />

          <h1>Cold Chain Logistics</h1>

          <p>
            Temperature-controlled transportation solutions designed for
            pharmaceuticals, healthcare, food and other sensitive cargo.
          </p>
        </div>
      </section>

      <section className="pentakuhl-grid">

        <div className="pentakuhl-card">
          <img src={img1} alt="" />
          <h3>Temperature Controlled</h3>
          <p>Safe transportation with continuous monitoring.</p>
        </div>

        <div className="pentakuhl-card">
          <img src={img2} alt="" />
          <h3>Global Coverage</h3>
          <p>Worldwide logistics through trusted partners.</p>
        </div>

        <div className="pentakuhl-card">
          <img src={img3} alt="" />
          <h3>Real-Time Tracking</h3>
          <p>Track every shipment from origin to destination.</p>
        </div>

        <div className="pentakuhl-card">
          <img src={img4} alt="" />
          <h3>Certified Handling</h3>
          <p>Maintaining product integrity at every step.</p>
        </div>

      </section>

      <section className="pentakuhl-about">

        <div>

          <h2>Why Choose PentaKUHL?</h2>

          <p>
            PentaKUHL provides specialized cold chain logistics for
            pharmaceutical, biotechnology and healthcare industries with
            temperature-controlled transportation, storage and monitoring.
          </p>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Pentakuhl;