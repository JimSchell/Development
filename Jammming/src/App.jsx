import './App.css'
import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults'
import Playlist from './components/Playlist'
import spotify from './Spotify';
import { authorize, getAccessToken } from './spotifyAuth'; 
import Silhouette from './assets/Silhouette.png';


function App() {

  const [token, setToken] = useState(null);
  const [error, setError] = useState("");
 useEffect (() => {
  getAccessToken()

  .then(token => {
    const savedToken = token|| spotify.getAccessToken();

    if (token) {
      spotify.setAccessToken(token);
    }

    setToken(savedToken);
    console.log("Spotify token available:", Boolean(savedToken));
  })
  .catch(() => setError("Spotify authentication failed."));
 }, []);

  
  const [playlistName, setPlaylistName] = useState("My Favorite Songs");
  const [playlistTracks, setPlaylistTracks] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  const trackURIs = playlistTracks.map(track => track.uri);
  const addTrack = (track) => {
    setPlaylistTracks(prevTracks => {
      if (prevTracks.some(existingTrack => existingTrack.id === track.id)){
        return prevTracks;
      }
    
      return [... prevTracks, track];
  });
};

  const removeTrack = (track) => {
    setPlaylistTracks(prevTracks => {
    return prevTracks.filter(existingTrack => existingTrack.id !== track.id)
    
  });
  };

  const updatePlaylistName = (name) => {
    setPlaylistName(name);
  };

  const savePlaylist = () => {
    spotify.savePlaylist(playlistName, trackURIs).then(() => {
      setPlaylistTracks([]);
    });
  };

const search = (term) => {
  
  spotify.search(term).then(results => {
    setSearchResults(results);
  })
  .catch(error => {
    console.error("Search error:", error);
    alert("Search failed: " + error.message);
  });
};



  return (
    <>
      <section id="center">
         <img
          src={Silhouette}
          alt="Person listening to music with headphones"
          className ="hero-silhouette"
          />
        <div>
          <header className="app-header">
  <div className="brand">
    <span className="brand-icon">J</span>
    <div>
      <h1>Jammming</h1>
      <p>Your music. Your mix.</p>
    </div>
  </div>

  {!token && (
    <button className="connect-button" onClick={authorize}>
      Connect to Spotify
    </button>
  )}
</header>
         

          <SearchBar onSearch={search} />
          
          <div className="music-container">

            <div className="music-panel">
              <SearchResults
              tracks={searchResults}
              onAdd={addTrack}
              />
            </div>


          <div className="music-panel">
            <Playlist
            playlistName={playlistName}
            playlistTracks={playlistTracks}
            onRemove={removeTrack}
            onSave={savePlaylist}
            onNameChange={updatePlaylistName}
            />
          </div>
          </div>
          {error && <p>{error}</p>}
         
        </div>
        
      </section>

      
    </>
  )
}

export default App
