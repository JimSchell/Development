import Tracklist from './Tracklist';
import { useState } from 'react'; 
import Silhouette from '../assets/Silhouette.png';

function Playlist(props) {
    const [name, setName] =useState(props.playlistName);
    return(
        <div className="playlist">
         
        
            <input 
            className="playlist-name-input"
            onChange={(event) => {
            setName(event.target.value);
            props.onNameChange(event.target.value); 
            }}
            value= {name} 
            type='text' 
            placeholder='Enter Playlist name' />

        {props.playlistTracks.length === 0 && (
        <div className="playlist-empty-state">
            <img
            src={Silhouette}
            alt="person listening to music"
            className="playlist-silhouette"
            />
            <h2>Your playlist is empty.</h2>
            <p>Search for songs and add your favorites!</p>
        </div>
            )}
            
            
            
            <Tracklist tracks={props.playlistTracks} onRemove={props.onRemove}/>
            
            <button className="save-button" onClick={props.onSave}>Save</button>

        </div>
    );
};

export default Playlist;