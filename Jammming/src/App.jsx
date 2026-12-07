import './App.css'
import { useState } from 'react';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults'
import Playlist from './components/Playlist'
import spotify from './Spotify';

function App() {

  const token = spotify.getAccessToken();
  const error = !token
  ? 'Unable to connect to Spotify. Please try again.'
  : '';
 

  const searchResults = [
    {
    name: "Emergence",
    artist: "Sleep Token",
    album: "Even In Arcadia",
    id: "track001",
    uri: "spotify-track:456"
    },

    {
      name: "Take Me Back To Eden",
      artist: "Sleep Token",
      album: "The Summoning",
      id: "Track002",
      uri: "spotify-track:457"
    }
  ];

  const playlistName = 'My Favorite Songs';
  const [playlistTracks, setPlaylistTracks] = useState([]);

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

  const savePlaylist = () => {
    console.log(trackURIs);
    setPlaylistTracks([]);
  };





  return (
    <>
      <section id="center">
        
        <div>
          <h1>Get started</h1>
          
          <SearchBar />
          
          <SearchResults tracks={searchResults} 
          onAdd={addTrack} />
          
          <Playlist playlistName={playlistName}
          playlistTracks={playlistTracks} 
          onRemove={removeTrack}
          onSave={savePlaylist}/>

          {error && <p>{error}</p>}
         
        </div>
        
      </section>

      
    </>
  )
}

export default App
