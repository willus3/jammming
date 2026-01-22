import React from 'react';
import Tracklist from './Tracklist';
import '../App.css';

const SearchResults = (props) => {
  return (
    <div className="search-results">
      <h2>Results</h2>
      {/* CRITICAL: Pass the onAdd prop down to Tracklist. 
         We also set isRemoval={false} so it shows "+" buttons.
      */}
      <Tracklist 
        tracks={props.searchResults} 
        onAdd={props.onAdd} 
        isRemoval={false} 
      />
    </div>
  );
};

export default SearchResults;
