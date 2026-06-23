import "./WhyChooseUs.css";

import truck from "../../assets/images/home/home.truck.png";
import warehouse from "../../assets/images/home/home.wearhouse.png";
import cargo from "../../assets/images/home/home.cargo.png";
import certificate from "../../assets/images/home/home.certificate-2.png";

function WhyChooseUs() {

    const features = [
        {
            image: truck,
            title: "Fast Transportation",
            text: "Reliable and timely transportation across domestic and international routes."
        },
        {
            image: warehouse,
            title: "Warehousing",
            text: "Secure storage facilities with efficient inventory management."
        },
        {
            image: cargo,
            title: "Cargo Handling",
            text: "Professional cargo handling with maximum safety and care."
        },
        {
            image: certificate,
            title: "Certified Services",
            text: "Trusted logistics partner following global quality standards."
        }
    ];

    return (

        <section className="why">

            <div className="why-heading">

                <h5>WHY CHOOSE US</h5>

                <h2>Reliable Logistics Partner</h2>

            </div>

            <div className="why-grid">

                {features.map((item,index)=>(

                    <div className="why-card" key={index}>

                        <img src={item.image} alt={item.title}/>

                        <h3>{item.title}</h3>

                        <p>{item.text}</p>

                    </div>

                ))}

            </div>

        </section>

    )

}

export default WhyChooseUs;