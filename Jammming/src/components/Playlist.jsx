import Tracklist from './Tracklist';
import { useState } from 'react'; 


function Playlist(props) {
    const [name, setName] =useState(props.playlistName);
    return(
        <div>
        
            <input 
            onChange={(event) => {
            setName(event.target.value);
            props.onNameChange(event.target.value); 
            }}
            value= {name} 
            type='text' 
            placeholder='Enter Playlist name' />
            
            
            
            <Tracklist tracks={props.playlistTracks} onRemove={props.onRemove}/>
            
            <button onClick={props.onSave}>Save</button>

        </div>
    );
};

export default Playlist;