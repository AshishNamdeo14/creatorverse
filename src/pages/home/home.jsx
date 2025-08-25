import React, { useState, useEffect } from "react";
import "./homeStyles.css";
import { useNavigate } from "react-router-dom";
import ShowCreators from "../all-creator/ShowCreators";
import supabase from "../../client.js";

const Home = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleAddCreator = () => {
    navigate("/add");
  };

  const handleShowCreators = () => {
    setIsOpen(true);
    setTimeout(() => {
      document
        .getElementById("creators-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  useEffect(() => {
    const fetchCreators = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("creators").select("*");
      if (error) {
        console.error("Error fetching creators:", error.message);
      } else {
        setCreators(data);
      }
      setLoading(false);
    };
    fetchCreators();
  }, []);

  const handleDeleteCreator = (id) => {
    setCreators((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <>
      <div className="home-container">
        <h1 className="home-title">✨ Creatorverse ✨</h1>
        <div className="button-group">
          <button className="home-btn add-btn" onClick={handleAddCreator}>
            ➕ Add Creator
          </button>
          <button className="home-btn show-btn" onClick={handleShowCreators}>
            🌍 Show Creators
          </button>
        </div>
      </div>
      {isOpen && (
        <div id="creators-section">
          <ShowCreators creators={creators} onDelete={handleDeleteCreator} />
        </div>
      )}
    </>
  );
};

export default Home;
