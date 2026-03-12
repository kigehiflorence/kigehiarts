import React from "react";

function Dashboard(){

const services=[
{
name:"Professional Makeup",
img:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
},
{
name:"Traditional Makeup",
img:"https://images.unsplash.com/photo-1500840216050-6ffa99d75160"
},
{
name:"Basic Makeup",
img:"https://images.unsplash.com/photo-1487412720507-e7ab37603c6f"
},
{
name:"Bridal Makeup",
img:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
}
]

return(

<div className="phone">

<div className="topbar"></div>

<div className="dashboard">

<h3>Welcome to Kigehiarts</h3>

<div className="banner">

<div>
<h4>Choose Your Perfect Look!</h4>
</div>

<img src="https://cdn-icons-png.flaticon.com/512/3050/3050155.png"/>

</div>

<div className="services">

{services.map((s,i)=>(
<div key={i} className="service-card">

<img src={s.img}/>

<h4>{s.name}</h4>

<button>VIEW DESIGNS & BOOK</button>

</div>
))}

</div>

</div>

</div>

)

}

export default Dashboard