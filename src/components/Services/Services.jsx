import "./Services.css";

import air from "../../assets/images/home/home-air-freight.png";
import sea from "../../assets/images/home/home-sea-freight.png";
import multi from "../../assets/images/home/home-multimodal-freight.png";

function Services() {

    const services = [
        {
            title: "Air Freight",
            image: air,
            desc: "Fast and reliable global air cargo transportation."
        },
        {
            title: "Sea Freight",
            image: sea,
            desc: "Cost-effective worldwide ocean freight solutions."
        },
        {
            title: "Multimodal Freight",
            image: multi,
            desc: "Integrated logistics using multiple transport modes."
        }
    ];

    return (

        <section className="services">

            <h5>OUR SERVICES</h5>

            <h2>Freight Solutions</h2>

            <div className="serviceGrid">

                {services.map((item,index)=>(

                    <div className="serviceCard" key={index}>

                        <img src={item.image} alt={item.title}/>

                        <div className="serviceContent">

                            <h3>{item.title}</h3>

                            <p>{item.desc}</p>

                        </div>

                    </div>

                ))}

            </div>

        </section>

    )

}

export default Services;