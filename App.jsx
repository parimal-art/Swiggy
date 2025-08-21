import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css"; // make sure to import your css file

const Header = () => {
  return (
    <div className="header">  
      <img src="https://png.pngtree.com/png-clipart/20200727/original/pngtree-restaurant-logo-design-vector-template-png-image_5441058.jpg"/>
      <ul>
        <li>Home</li>
        <li>About Us</li>
        <li>Contact Us</li>
        <li>Cart</li>
      </ul>
    </div>
  );
};

const ResturantCart = (props) =>{
  const {resData} = props;
  return(
    <div className="cart">
      <img
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
          resData.info.cloudinaryImageId
        }
        alt="restaurant"
/>

      <div>
        <h3>{resData.info.name}</h3>
        <h4>{resData.info.cuisines.join(", ")}</h4>
        <h4>{resData.info.avgRating+" Star Rating"}</h4>
        <h4>{resData.info.costForTwo}</h4>
      </div>

    </div>
  )
}
const resObj = [
  {
    "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
    "info": {
      "id": "625927",
      "name": "Kathi Junction",
      "cloudinaryImageId": "nigqvxgzvyxtfjuqasgg",
      "locality": "Bunglow Madhuvan Colony",
      "areaName": "Prasia Road",
      "costForTwo": "₹200 for two",
      "cuisines": ["rolls", "Burgers", "Pizzas", "Fast Food"],
      "avgRating": 4.3,
      "avgRatingString": "4.3",
      "totalRatingsString": "390",
      "sla": { "deliveryTime": 49, "slaString": "45-55 mins" }
    },
    "cta": {
      "link": "https://www.swiggy.com/city/chhindwara/kathi-junction-bunglow-madhuvan-colony-prasia-road-rest625927",
      "text": "RESTAURANT_MENU",
      "type": "WEBLINK"
    }
  },
  {
    "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
    "info": {
      "id": "830418",
      "name": "Indian Coffee House",
      "cloudinaryImageId": "2469fa88ee9b0b5d1366ba88f2a7fa7f",
      "locality": "Chhindwara City",
      "areaName": "Khajri Chowk",
      "costForTwo": "₹300 for two",
      "cuisines": ["South Indian", "Chinese", "Fast Food", "Beverages"],
      "avgRating": 4.5,
      "avgRatingString": "4.5",
      "totalRatingsString": "240",
      "sla": { "deliveryTime": 42, "slaString": "40-50 mins" }
    },
    "cta": {
      "link": "https://www.swiggy.com/city/chhindwara/indian-coffee-house-city-khajri-chowk-rest830418",
      "text": "RESTAURANT_MENU",
      "type": "WEBLINK"
    }
  },
  {
    "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
    "info": {
      "id": "1003415",
      "name": "Pastas By Pizza Hut",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/12/5/f249ac91-2d8f-472b-b60c-4a7ea4ed9f86_1003415.jpg",
      "locality": "Chhindwara",
      "areaName": "Chhindwara City",
      "costForTwo": "₹400 for two",
      "cuisines": ["Pastas"],
      "avgRating": 3.5,
      "avgRatingString": "3.5",
      "totalRatingsString": "7",
      "sla": { "deliveryTime": 52, "slaString": "50-60 mins" }
    },
    "cta": {
      "link": "https://www.swiggy.com/city/chhindwara/pastas-by-pizza-hut-chhindwara-city-rest1003415",
      "text": "RESTAURANT_MENU",
      "type": "WEBLINK"
    }
  },
  {
    "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
    "info": {
      "id": "234875",
      "name": "Adil Hotel",
      "cloudinaryImageId": "gp1ityra6utvzqn6ghnv",
      "locality": "Rautha Wada",
      "areaName": "Chhindwara Locality",
      "costForTwo": "₹150 for two",
      "cuisines": ["Biryani", "Tandoor"],
      "avgRating": 4.4,
      "avgRatingString": "4.4",
      "totalRatingsString": "1.3K+",
      "sla": { "deliveryTime": 34, "slaString": "30-35 mins" }
    },
    "cta": {
      "link": "https://www.swiggy.com/city/chhindwara/adil-hotel-rautha-wada-chhindwara-locality-rest234875",
      "text": "RESTAURANT_MENU",
      "type": "WEBLINK"
    }
  }
];
const Body = () =>{
  return(
    <div className="res-card">
      <div className="search">Search Here</div>
      <div className="res-container">
        <div className="res-container">
          {resObj.map((restaurant) => (
            <ResturantCart key={restaurant.info.id} resData={restaurant} />
          ))}
        </div>
        
      </div>
    </div>
  )
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <>
    <Header />
    <Body/>
  </>
);
