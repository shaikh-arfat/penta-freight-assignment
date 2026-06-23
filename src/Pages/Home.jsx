import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Services from "../components/Services/Services";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import IndustriesSection from "../components/IndustriesSection/IndustriesSection";
import Awards from "../components/Awards/Awards";
import GlobalFootprint from "../components/GlobalFootprint/GlobalFootprint";
import Footer from "../components/Footer/Footer";



function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>

<Services/>
<WhyChooseUs />
<IndustriesSection/>
<Awards />
<GlobalFootprint />

      <Footer />
      
    </>
  );
}

export default Home;