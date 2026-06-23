import "./About.css";
import aboutImage from "../../assets/images/about.png";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-image">
        <img src={aboutImage} alt="About Penta Freight" />
      </div>

      <div className="about-content">
        <span>ABOUT US</span>

        <h2>
          Connecting Businesses Through
          <br />
          Smart Logistics
        </h2>

        <p>
          Penta Freight delivers end-to-end logistics solutions across air,
          sea and land transportation with a strong global network and
          customer-focused approach.
        </p>

        <button>Read More</button>
      </div>

    </section>
  );
}

export default About;