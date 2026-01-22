import React from 'react';
import Track from './Track';
import '../App.css';

const Tracklist = (props) => {
  return (
    <div className="tracklist">
      {props.tracks && props.tracks.map((track) => {
        return (
          <Track 
            key={track.id} 
            track={track}
            onAdd={props.onAdd}       // Pass the Add function
            onRemove={props.onRemove} // Pass the Remove function
            isRemoval={props.isRemoval}
          />
        );
      })}
    </div>
  );
};

export default Tracklist;