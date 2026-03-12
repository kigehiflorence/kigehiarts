import React from "react";

function Booking(){

return(

<div className="phone">

<div className="topbar"></div>

<div className="booking">

<h3>BOOK APPOINTMENT</h3>

<div className="section-title">
CHOOSE DATE
</div>

<div className="calendar">

<h4>SEPTEMBER</h4>

<div className="calendar-grid">

{Array.from({length:30},(_,i)=>(
<div key={i}>{i+1}</div>
))}

</div>

</div>

<div className="section-title">
SELECT MAKEUP DESIGN
</div>

<div className="designs">

<img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f"/>
<img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"/>
<img src="https://images.unsplash.com/photo-1500840216050-6ffa99d75160"/>

</div>

<div className="section-title">
TIME
</div>

<div className="time">

<div className="time-box">09</div>
<div className="time-box">30</div>
<div className="time-box">AM</div>

</div>

<button className="payment-btn">
PROCESS TO PAYMENT
</button>

</div>

</div>

)

}

export default Booking