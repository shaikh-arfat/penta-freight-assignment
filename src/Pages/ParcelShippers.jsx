import { useEffect, useState } from "react";
import Loader from "../components/Loader/Loader";
import Navbar from "../components/Navbar/Navbar";
import "./PentakuhlPages.css";
import img1 from "../assets/images/pentakuhl/pentakuhl.1.png";
import img2 from "../assets/images/pentakuhl/pentakuhl.2.png";
import Footer from "../components/Footer/Footer";

function ParcelShippers() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    
      <>
  <Navbar />

  <section className="pk-hero">

    <div className="pk-text">

      <h1>Parcel Shippers</h1>

      <p>
        PentaKUHL Parcel Shippers provide reliable temperature-controlled
        logistics for pharmaceuticals, food products and sensitive cargo,
        ensuring safety and quality throughout transportation.
      </p>

      <button>Explore Solution</button>

    </div>

    <div className="pk-image">

      <img src={img1} alt="Parcel Shipper" />

    </div>

  </section>

  <section className="pk-features">

    <div className="feature">
      <h3>Temperature Controlled</h3>
      <p>Maintains product integrity during transit.</p>
    </div>

    <div className="feature">
      <h3>Global Logistics</h3>
      <p>Worldwide shipping network with reliable tracking.</p>
    </div>

    <div className="feature">
      <h3>Eco Friendly</h3>
      <p>Reusable insulated shipping containers.</p>
    </div>

  </section>

  <section className="gallery">

    <img src={img2} alt="" />

  </section>

  <Footer />

</>
  );
}

export default ParcelShippers;