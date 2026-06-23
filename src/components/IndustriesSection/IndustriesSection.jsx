import "./IndustriesSection.css";

const industries = [
  "Healthcare",
  "Automotive",
  "Retail",
  "Pharmaceutical",
  "Technology",
  "Industrial"
];

function IndustriesSection() {
  return (
    <section className="industries-section">

      <h5>INDUSTRIES</h5>

      <h2>Industries We Serve</h2>

      <div className="industry-grid">

        {industries.map((item,index)=>(
          <div className="industry-card" key={index}>
            <h3>{item}</h3>
          </div>
        ))}

      </div>

    </section>
  );
}

export default IndustriesSection;