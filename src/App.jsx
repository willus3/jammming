import { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults';
import Playlist from './components/Playlist';

// NEW: Import our mock API helper
import Spotify from './util/Spotify';

function App() {
  // 1. Start with an empty list (Simulating a fresh app)
  const [searchResults, setSearchResults] = useState([]);

  // 2. Playlist State
  const [playlistName, setPlaylistName] = useState("My Playlist");
  const [playlistTracks, setPlaylistTracks] = useState([]);

  // 3. Add Track Logic
  const addTrack = (track) => {
    const isPresent = playlistTracks.find((savedTrack) => savedTrack.id === track.id);
    if (!isPresent) {
      setPlaylistTracks((prevTracks) => [...prevTracks, track]);
    }
  };

  // 4. Remove Track Logic
  const removeTrack = (track) => {
    setPlaylistTracks((prevTracks) => 
      prevTracks.filter((currentTrack) => currentTrack.id !== track.id)
    );
  };

  // 5. Update Name Logic
  const updatePlaylistName = (name) => {
    setPlaylistName(name);
  };

  // 6. Save Playlist Logic
  const savePlaylist = () => {
    const trackUris = playlistTracks.map((track) => track.uri);
    Spotify.savePlaylist(playlistName, trackUris).then(() => {
      setPlaylistName("New Playlist");
      setPlaylistTracks([]);
      alert("Playlist saved successfully!"); // Mock confirmation
    });
  };

  // NEW: Search Logic (Step 11)
  const search = (term) => {
    // Call our mock API
    Spotify.search(term).then((results) => {
      // When the "Promise" resolves (after 1 second), update the state
      setSearchResults(results);
    });
  };

  return (
    <div className="app">
      <h1>Jammming</h1>
      
      {/* Pass the search function down */}
      <SearchBar onSearch={search} />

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
          onSave={savePlaylist} 
        />
      </div>
    </div>
  );
}

export default App;