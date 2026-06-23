import { useEffect, useState } from "react";
import "./PentakuhlPages.css";
import Loader from "../components/Loader/Loader";
import Navbar from "../components/Navbar/Navbar";
import img3 from "../assets/images/pentakuhl/pentakuhl.3.png";
import img4 from "../assets/images/pentakuhl/pentakuhl.4.png";
import Footer from "../components/Footer/Footer";

function PalletShippers() {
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

      <h1>Pallet Shippers</h1>

      <p>
        PentaKUHL Pallet Shippers are designed for larger pharmaceutical
        shipments requiring consistent temperature control, durability,
        and international compliance.
      </p>

      <button>Explore Solution</button>

    </div>

    <div className="pk-image">

      <img src={img3} alt="" />

    </div>

  </section>

  <section className="pk-features">

    <div className="feature">
      <h3>Heavy Cargo</h3>
      <p>Suitable for palletized pharmaceutical shipments.</p>
    </div>

    <div className="feature">
      <h3>Long Duration Cooling</h3>
      <p>Reliable insulation for extended transportation.</p>
    </div>

    <div className="feature">
      <h3>Reusable Design</h3>
      <p>Cost-effective and environmentally friendly.</p>
    </div>

  </section>

  <section className="gallery">

    <img src={img4} alt="" />

  </section>

  <Footer />

</>
  );
}

export default PalletShippers;