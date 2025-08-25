import React from "react";
import "./showCreatorStyles.css";  
import CreatorCard from "../../components/creator-card/CreatorCard";   // Assuming you have a CSS file for styling

const ShowCreators = ({ creators ,onDelete}) => {
  console.log("onDelete",onDelete);
 
  return (
   <div className="all-creators">
      <h1>All Creators</h1>
      <div className="creators-grid">
        {creators.map((creator, index) => (
          <CreatorCard key={index} creator={creator} onDelete={onDelete}/>
        ))}
      </div>
    </div>
  );
};

export default ShowCreators;
