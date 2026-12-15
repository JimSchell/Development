import { useState } from 'react';

function SearchBar(props) {
    const [term, setTerm] = useState("");
    return (
        <div>
        <h2> Search for a song or Artist </h2>
        <input 
            type="text"
            value ={term}
            onChange={(event) => setTerm(event.target.value)}
        />

        <button onClick={() => props.onSearch(term)}>Search</button>
        </div>
    );
};


export default SearchBar;