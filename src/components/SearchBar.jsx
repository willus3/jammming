import React, { useState } from 'react';
import '../App.css';

const SearchBar = (props) => {
  // State to hold the user's search term
  const [term, setTerm] = useState("");

  // Update state when user types
  const handleTermChange = (e) => {
    setTerm(e.target.value);
  };

  // Trigger the search when button is clicked
  const search = () => {
    props.onSearch(term);
  };

  return (
    <div className="search-bar">
      <input 
        placeholder="Enter A Song, Album, or Artist" 
        onChange={handleTermChange}
      />
      <button className="search-button" onClick={search}>
        SEARCH
      </button>
    </div>
  );
};

export default SearchBar;