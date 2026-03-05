import React from "react";

function ServiceCard({title,image}) {
  return (
    <div className="service-card">

      <img src={image} alt={title}/>

      <div className="service-content">

        <h4>{title}</h4>

        <button className="book-btn">
          View Designs & Book
        </button>

      </div>

    </div>
  );
}

export default ServiceCard;