import React from "react";
import { FaTwitter, FaInstagram, FaLinkedin, FaEdit, FaTrash } from "react-icons/fa";
import "./creatorCard.css";
import supabase from "../../client.js"
import { useNavigate } from "react-router-dom";

const CreatorCard = ({ creator ,onDelete }) => {
   const navigate = useNavigate();
  const { name, description, imageURL, twitterURL, instaUrl, linkedUrl, id } = creator;
  const handleViewCreator = (id) => {
    console.log("Hi clicked" + id);
  };

   const handleDeleteCreator = async (e,id) => {
     e.stopPropagation(); 
     console.log('Deleting:', id);
     const {data,error} = await supabase.from("creators").delete().eq('id',id).select();
     if(error){
      console.log("error while deleting" , id);
     }else{
      console.log('Deleted:', data);
      onDelete(id);
     }
  };

  const handleUpdateCreator = (id) => {
   navigate(`/edit/${id}`);  
  }
  return (
    <div onClick={(e) => handleViewCreator(e,id)}>
      <div className="creator-card">
        <div
          className="creator-bg"
          style={{ backgroundImage: `url(${imageURL})` }}
        >
          <div className="overlay">
            <h2 className="creator-name">{name}</h2>
            <p className="creator-desc">{description}</p>

            <div className="social-icons">
              <a href={twitterURL} target="_blank" rel="noreferrer">
                <FaTwitter />
              </a>
              <a href={instaUrl} target="_blank" rel="noreferrer">
                <FaInstagram />
              </a>
              <a href={linkedUrl} target="_blank" rel="noreferrer">
                <FaLinkedin />
              </a>
            </div>

            <div className="button-container">
              <button
                className="edit-btn"
                onClick={() => handleUpdateCreator(creator.id)}
              >
                <FaEdit /> Edit
              </button>
              <button
                className="delete-btn"
                onClick={(e) => handleDeleteCreator(e,id)}
              >
                <FaTrash /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorCard;
