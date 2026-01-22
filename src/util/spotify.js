// src/util/Spotify.js

const Spotify = {
  getAccessToken() {
    // In the real version, this checks the URL for a token.
    // In our Mock version, we just return a fake token to keep the app happy.
    return "MOCK_ACCESS_TOKEN";
  },

  // Step 11: Search
  // We simulate a network request using a Promise
  search(term) {
    console.log(`Searching Spotify for: ${term}`);
    
    // We return a Promise to mimic the delay of a real internet call
    return new Promise((resolve) => {
      setTimeout(() => {
        // Return fake data that looks exactly like Spotify's JSON structure
        resolve([
          {
            id: '1',
            name: 'Tiny Dancer (Real Search)',
            artist: 'Elton John',
            album: 'Madman Across The Water',
            uri: 'spotify:track:1'
          },
          {
            id: '2',
            name: 'Stronger (Real Search)',
            artist: 'Britney Spears',
            album: 'Oops!... I Did It Again',
            uri: 'spotify:track:2'
          },
          {
            id: '3',
            name: 'So What (Real Search)',
            artist: 'Pink',
            album: 'Funhouse',
            uri: 'spotify:track:3'
          }
        ]);
      }, 1000); // 1 second delay to feel like "loading"
    });
  },

  // Step 12: Save Playlist
  savePlaylist(name, trackUris) {
    if (!name || !trackUris.length) {
      return;
    }

    console.log(`Saving playlist: ${name} with tracks: ${trackUris}`);
    
    // Simulate the time it takes to save to the server
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(); // Resolve successfully after 1 second
      }, 1000);
    });
  }
};

export default Spotify;