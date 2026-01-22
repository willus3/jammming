import { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults';
import Playlist from './components/Playlist';

function App() {
  // 1. State for Search Results (Mock Data)
  const [searchResults, setSearchResults] = useState([
    { id: 1, name: 'Tiny Dancer', artist: 'Elton John', album: 'Madman Across The Water', uri: 'spotify:track:1' },
    { id: 2, name: 'Stronger', artist: 'Britney Spears', album: 'Oops!... I Did It Again', uri: 'spotify:track:2' },
    { id: 3, name: 'So What', artist: 'Pink', album: 'Funhouse', uri: 'spotify:track:3' }
  ]);

  // 2. State for the Playlist
  const [playlistName, setPlaylistName] = useState("My Playlist");
  const [playlistTracks, setPlaylistTracks] = useState([
    { id: 4, name: 'Playlist Song', artist: 'Test Artist', album: 'Test Album', uri: 'spotify:track:4' }
  ]);

  // 3. Function to ADD a track
  const addTrack = (track) => {
    const isPresent = playlistTracks.find((savedTrack) => savedTrack.id === track.id);
    if (!isPresent) {
      setPlaylistTracks((prevTracks) => [...prevTracks, track]);
    }
  };

  // 4. Function to REMOVE a track
  const removeTrack = (track) => {
    setPlaylistTracks((prevTracks) => 
      prevTracks.filter((currentTrack) => currentTrack.id !== track.id)
    );
  };

  // 5. Function to UPDATE playlist name
  const updatePlaylistName = (name) => {
    setPlaylistName(name);
  };

  return (
    <div className="app">
      <h1>Jammming</h1>
      <SearchBar />
      <div className="app-content">
        <SearchResults 
          searchResults={searchResults} 
          onAdd={addTrack} 
        />
        
        <Playlist 
          playlistName={playlistName} 
          playlistTracks={playlistTracks}
          onRemove={removeTrack}
          onNameChange={updatePlaylistName} 
        />
      </div>
    </div>
  );
}

export default App;