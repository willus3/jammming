import React from 'react';
import '../App.css';

const Track = (props) => {
  
  // Helper for adding
  const addTrack = () => {
    props.onAdd(props.track);
  };

  // Helper for removing
  const removeTrack = () => {
    props.onRemove(props.track);
  };

  const renderAction = () => {
    if (props.isRemoval) {
      // If we are in the Playlist, show - and call removeTrack
      return <button className="track-action" onClick={removeTrack}>-</button>;
    } else {
      // If we are in the Results, show + and call addTrack
      return <button className="track-action" onClick={addTrack}>+</button>;
    }
  };

  return (
    <div className="track">
      <div className="track-information">
        <h3>{props.track.name}</h3>
        <p>{props.track.artist} | {props.track.album}</p>
      </div>
      {renderAction()}
    </div>
  );
};

export default Track;