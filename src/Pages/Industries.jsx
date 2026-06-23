import "./Industries.css";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

import bg from "../assets/images/industries/industries-bg.jpeg";

import pharma from "../assets/images/industries/industries.pharma.png";
import chemical from "../assets/images/industries/industries.chemicals.png";
import textile from "../assets/images/industries/industries.textile.png";
import energy from "../assets/images/industries/industries.energy.png";
import electronics from "../assets/images/industries/industries.electronics.png";

const industries = [
  {
    title: "Pharmaceuticals",
    image: pharma,
    desc: "Temperature-controlled logistics ensuring product safety worldwide.",
  },
  {
    title: "Chemicals",
    image: chemical,
    desc: "Reliable transport for hazardous and industrial chemical cargo.",
  },
  {
    title: "Textiles",
    image: textile,
    desc: "End-to-end logistics for textile manufacturers and exporters.",
  },
  {
    title: "Energy",
    image: energy,
    desc: "Specialized logistics solutions for energy and infrastructure projects.",
  },
  {
    title: "Electronics",
    image: electronics,
    desc: "Fast and secure delivery of sensitive electronic equipment.",
  },
  {
    title: "Automobile",
    image: electronics,
    desc: "Efficient transportation of automotive components worldwide.",
  },
];

function Industries() {
  return (
    <>
      <Navbar />

      <section
        className="industries-hero"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="overlay"></div>

        <div className="hero-content">
          <h1>INDUSTRIES</h1>

          <p>
            Over the past two decades, Penta Freight has successfully served
            multiple industries with customized logistics solutions across the
            globe.
          </p>
        </div>
      </section>

      <section className="industries-section">

        <div className="industries-grid">

          {industries.map((item, index) => (

            <div
              className={`industry-card card-${index}`}
              key={index}
            >

              <img src={item.image} alt={item.title} />

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          ))}

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Industries;