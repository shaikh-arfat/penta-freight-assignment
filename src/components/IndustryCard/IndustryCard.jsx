import "./IndustryCard.css";

function IndustryCard({ image, title }) {
  return (
    <div className="industry-card">
      <img src={image} alt={title} />
      <div className="overlay">
        <h3>{title}</h3>
        <button>Learn More</button>
      </div>
    </div>
  );
}

export default IndustryCard;