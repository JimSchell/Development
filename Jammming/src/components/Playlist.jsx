import Tracklist from './Tracklist';
import { useState } from 'react'; 


function Playlist(props) {
    const [name, setName] =useState(props.playlistName);
    return(
        <div>
        
            <input onChange={(event) => setName(event.target.value)} 
            value= {name} 
            type='text' 
            placeholder='Enter Playlist name' />
            
            <h2>{name}</h2>
            
            <Tracklist tracks={props.playlistTracks} onRemove={props.onRemove}/>
            
            <button>Save</button>

        </div>
    );
};

export default Playlist;