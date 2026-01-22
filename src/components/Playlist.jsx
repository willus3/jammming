import React from 'react';
import Tracklist from './Tracklist';
import '../App.css';

const Playlist = (props) => {
  
  // Helper function to handle typing
  const handleNameChange = (e) => {
    props.onNameChange(e.target.value);
  };

  return (
    <div className="playlist">
      {/* Connect the input to the handler */}
      <input 
        defaultValue={'New Playlist'} 
        className="playlist-name-input"
        onChange={handleNameChange}
      />
      
      <Tracklist 
        tracks={props.playlistTracks} 
        onRemove={props.onRemove} 
        isRemoval={true} 
      />
      
      <button className="playlist-save" onClick={props.onSave}>SAVE TO SPOTIFY</button>
    </div>
  );
};

export default Playlist;