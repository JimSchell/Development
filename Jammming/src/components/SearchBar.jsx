
import { useState } from 'react';

function SearchBar(props) {
  const [term, setTerm] = useState("");

  return (
    <div className="search-section">
      <h2>Find your next favourite track</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search songs or artists..."
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              props.onSearch(term);
            }
          }}
        />

        <button onClick={() => props.onSearch(term)}>
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
