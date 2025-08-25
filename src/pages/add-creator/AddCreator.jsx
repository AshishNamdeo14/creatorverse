import React, { useState,useEffect } from 'react';
import './AddCreator.css';
import supabase from "../../client.js"; 
import { useParams } from 'react-router-dom';

const AddCreator = ({isEdit = false}) => {
   
  const {id}  = useParams();
  
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    imageURL: "",
    linkedUrl: "",
    twitterURL: "",
    instaUrl: ""
  });

  useEffect(() =>{
  
    if(id && isEdit){
       console.log("isEdit",isEdit);
      const fetchCreator = async () => {
        const {data,error} = await supabase.from("creators").select("*").eq('id',id).single();
        if(error){
          console.log(error,"Failed in Fetching the Creator");
        }
           console.log(data,"reator");
          setFormData(data);
      }

      fetchCreator();
    }

  },[isEdit,id])

  const  handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted", formData);
    if(isEdit){
     const { data, error } = await supabase
  .from("creators")
  .update({
    name: formData.name,
    description: formData.description,
    imageURL: formData.imageURL,
    linkedUrl: formData.linkedUrl,
    twitterURL: formData.twitterURL,
    instaUrl: formData.instaUrl
  })
  .eq("id", id);
    if (error) {
      console.log("Update failed:", error);
    } else {
      console.log("Updated successfully:", data);
    }
        setFormData({
      name: "",
      description: "",
      imageURL: "",
      linkedUrl: "",
      twitterURL: "",
      instaUrl: ""
    });
    
    }else{
      const {data,error} = await supabase.from("creators").insert([{
      name: formData.name,
      description: formData.description,
      imageURL: formData.imageURL,
      linkedUrl: formData.linkedUrl,
      twitterURL: formData.twitterURL,
      instaUrl: formData.instaUrl
    }]);
    if (error) {
      console.error("Error inserting data:", error.message);
      alert("Failed to add creator");
      }else {
      console.log("Data inserted:", data);
      alert("Creator added successfully!");
  setFormData({
    name: "",
    description: "",
    imageURL: "",
    linkedUrl: "",
    twitterURL: "",
    instaUrl: ""
  });
}
    
  
}



  }

  return (
    <div className="page-background">
      <div className="add-creator-container">
        <h1>Add Creator</h1>
        <form onSubmit={handleSubmit}>
          <h2>Name</h2>
          <div className="input-wrapper">
            <i className="fas fa-user"></i>
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <h2>Description</h2>
          <div className="input-wrapper">
            <i className="fas fa-info-circle"></i>
            <input
              type="text"
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <h2>Image</h2>
          <p>Provide a link to an image of your creator. Be sure to include the http://</p>
          <div className="input-wrapper">
            <i className="fas fa-image"></i>
            <input
              type="text"
              placeholder="Image URL"
              value={formData.imageURL}
              onChange={(e) => setFormData({ ...formData, imageURL: e.target.value })}
            />
          </div>
          
          <h2>LinkedIn</h2>
           <p>The creator's LinkedIn handle Url</p>
          <div className="input-wrapper">
            <i className="fab fa-linkedin"></i>
            <input
              type="text"
              placeholder="LinkedIn URL"
              value={formData.linkedUrl}
              onChange={(e) => setFormData({ ...formData, linkedUrl: e.target.value })}
            />
          </div>


          <h2>Twitter</h2>
            <p>The creator's Twitter handle Url</p>
           <p></p>
          <div className="input-wrapper">
            <i className="fab fa-twitter"></i>
            <input
              type="text"
              placeholder="Twitter URL"
              value={formData.twitterURL}
              onChange={(e) => setFormData({ ...formData, twitterURL: e.target.value })}
            />
          </div>

          <h2>Instagram</h2>
          <p>The creator's Instagram handle Url</p>
          <div className="input-wrapper">
            <i className="fab fa-instagram"></i>
            <input
              type="text"
              placeholder="Instagram URL"
              value={formData.instaUrl}
              onChange={(e) => setFormData({ ...formData, instaUrl: e.target.value })}
            />
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default AddCreator;
