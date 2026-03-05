import React from "react";
import Banner from "../components/Banner";
import ServiceCard from "../components/ServiceCard";
import "../styles/main.css";

function Home() {

  const services = [
    {
      title:"Professional Makeup",
      image:"https://images.unsplash.com/photo-1487412720507-e7ab37603c6f"
    },
    {
      title:"Traditional Makeup",
      image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    },
    {
      title:"Basic Makeup",
      image:"https://images.unsplash.com/photo-1500840216050-6ffa99d75160"
    },
    {
      title:"Bridal Makeup",
      image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    }
  ];

  return (

    <div>

      <Banner/>

      <div className="services-grid">

        {services.map((service,index)=>(
          <ServiceCard
            key={index}
            title={service.title}
            image={service.image}
          />
        ))}

      </div>

    </div>

  );

}

export default Home;