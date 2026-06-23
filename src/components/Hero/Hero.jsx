import "./Hero.css";
import heroVideo from "../../assets/videos/homevideo.mp4";

function Hero() {
  return (
    <section className="hero">

      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div className="scroll-indicator">
        <span></span>
      </div>

    </section>
  );
}

export default Hero;