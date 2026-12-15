import './App.css'
import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults'
import Playlist from './components/Playlist'
import spotify from './Spotify';
import { authorize, getAccessToken } from './spotifyAuth'; 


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
  });
};



  return (
    <>
      <section id="center">
        
        <div>
          <h1>Get started</h1>
          {!token && <button onClick={authorize}>Connect to Spotify</button>}
          
          <SearchBar onSearch={search} />
          
          <SearchResults tracks={searchResults} 
          onAdd={addTrack} />
          
          <Playlist 
          playlistName={playlistName}
          playlistTracks={playlistTracks} 
          onRemove={removeTrack}
          onSave={savePlaylist}
          onNameChange={updatePlaylistName}/>

          {error && <p>{error}</p>}
         
        </div>
        
      </section>

      
    </>
  )
}

export default App
