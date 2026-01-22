# Jammming 🎵

A React web application that allows users to search for songs, create custom playlists, and save them. 

**Note:** Due to current restrictions on new Spotify Developer Apps, this project currently runs in **"Mock Mode"**. It simulates API latency and data retrieval to demonstrate full functionality without requiring live Spotify credentials.

## 🚀 Features

* **Search:** Users can query a database of songs (simulated).
* **Playlist Creation:** Custom playlist naming and management.
* **Track Management:** Add songs from search results and remove them from the playlist.
* **Save Functionality:** Simulates saving the playlist to a user's account with a success feedback loop and state reset.
* **Async Interactions:** Uses Promises to simulate network latency (loading states) for a realistic user experience.

## 🛠 Technologies Used

* **React:** Functional components, Hooks (`useState`), and Props for state management.
* **JavaScript (ES6+):** Arrow functions, array methods (`map`, `filter`, `find`), and asynchronous logic (`Promises`).
* **CSS3:** Custom styling with Flexbox for responsive layout.
* **Git:** Version control.

## ⚙️ How to Run Locally

This project was bootstrapped with [Vite](https://vitejs.dev/) (or Create React App).

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/yourusername/jammming.git](https://github.com/yourusername/jammming.git)
    cd jammming
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the application:**
    ```bash
    npm run dev
    # or "npm start" depending on your setup
    ```

4.  Open your browser to the URL shown in the terminal (usually `http://localhost:5173`).

## 📂 Project Structure

* `App.jsx`: Main state container. Handles the "business logic" (adding/removing tracks, searching).
* `SearchBar.jsx`: Captures user input.
* `SearchResults.jsx`: Displays the list of songs returned from the search.
* `Playlist.jsx`: Displays the user's current playlist and handles the save action.
* `Spotify.js`: A mock service module that replicates the behavior of the Spotify API (Search & Save) using Promises.

## 🚧 Future Improvements

Once Spotify lifts the restriction on new Developer Apps:
1.  Replace the mock `Spotify.js` module with real `fetch()` calls to the Spotify Web API.
2.  Implement OAuth 2.0 Implicit Grant flow for real user authentication.